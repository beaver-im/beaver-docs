#!/usr/bin/env node
/**
 * CSDN 图床单文件上传脚本
 *
 * 用法：
 *   node csdn-upload.mjs "E:/code/mine/beaver/beaver-docs/public/screenshots/open/auth-端适配.png"
 *
 * 说明：
 *   1. 在下面「凭据配置」区填好你的密钥/cookie；
 *   2. 运行时把要上传的文件地址作为第 1 个参数传进来；
 *   3. 脚本会读取文件 -> 调 CSDN 接口申请本次上传签名 -> 上传到图床 -> 打印 URL。
 *
 * 注意：这个文件里填了真实凭据后不要提交到 git。
 */

// ===================== 凭据配置 =====================
// 1) 从 https://editor.csdn.net 登录后复制的 cookie（必填）
const CSDN_COOKIE = '';

// 2) 签名接口的 x-ca 头（必填，从 DevTools 复制，注意有时效）
const CSDN_XCA_KEY = '';
const CSDN_XCA_NONCE = '';
const CSDN_XCA_SIGNATURE = '';
const CSDN_XCA_TIMESTAMP = '';
// ====================================================

import fs from 'node:fs';
import path from 'node:path';

const cookie = process.env.CSDN_COOKIE || CSDN_COOKIE;
const xcaKey = process.env.CSDN_XCA_KEY || CSDN_XCA_KEY;
const xcaNonce = process.env.CSDN_XCA_NONCE || CSDN_XCA_NONCE;
const xcaSignature = process.env.CSDN_XCA_SIGNATURE || CSDN_XCA_SIGNATURE;
const xcaTimestamp = process.env.CSDN_XCA_TIMESTAMP || CSDN_XCA_TIMESTAMP;
const fileArg = process.argv[2];

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const DEFAULT_HOST = 'https://csdn-img-blog.obs.cn-north-4.myhuaweicloud.com/';

function mimeOf(ext) {
  const e = String(ext).toLowerCase().replace(/^\./, '');
  if (e === 'jpg' || e === 'jpeg') return 'image/jpeg';
  return 'image/png';
}

function extractUrl(text) {
  try {
    const j = JSON.parse(text);
    for (const c of [j?.data?.imageUrl, j?.imageUrl, j?.data?.url, j?.url]) {
      if (typeof c === 'string' && c.startsWith('http')) return c;
    }
  } catch { /* 非 JSON，走正则 */ }
  const m = text.match(/https?:\/\/[^\s"'<>]+(?:csdnimg|csdn\.net)[^\s"'<>]*/i);
  return m ? m[0].replace(/\\\//g, '/') : null;
}

async function requestSignature(ext) {
  const res = await fetch('https://bizapi.csdn.net/resource-api/v1/image/direct/upload/signature', {
    method: 'POST',
    headers: {
      accept: 'application/json, text/plain, */*',
      'accept-language': 'zh-CN,zh;q=0.9',
      'content-type': 'application/json;charset=UTF-8',
      cookie,
      origin: 'https://editor.csdn.net',
      referer: 'https://editor.csdn.net/',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-site',
      'user-agent': UA,
      'x-ca-key': xcaKey,
      'x-ca-nonce': xcaNonce,
      'x-ca-signature': xcaSignature,
      'x-ca-signature-headers': 'x-ca-key,x-ca-nonce,x-ca-timestamp',
      'x-ca-timestamp': xcaTimestamp,
    },
    body: JSON.stringify({ imageTemplate: '', appName: 'direct_blog', imageSuffix: ext }),
  });
  const body = await res.text();
  let json;
  try { json = JSON.parse(body); } catch { throw new Error(`申请签名返回非 JSON: ${body.slice(0, 200)}`); }
  if (json.code !== 200 || !json.data) throw new Error(`申请签名失败: ${body.slice(0, 300)}`);
  return json.data;
}

function buildForm(data, filePath, ext) {
  const form = new FormData();
  // 第一个接口返回什么，就按 OBS 表单要求原样带过去
  form.append('key', data.filePath);
  form.append('policy', data.policy);
  form.append('signature', data.signature);
  form.append('callbackBody', data.callbackBody);
  form.append('callbackBodyType', data.callbackBodyType);
  form.append('callbackUrl', data.callbackUrl);
  form.append('AccessKeyId', data.accessId);
  for (const [k, v] of Object.entries(data.customParam || {})) {
    form.append(`x:${k}`, String(v));
  }
  const buf = fs.readFileSync(filePath);
  form.append('file', new Blob([buf], { type: mimeOf(ext) }), path.basename(filePath));
  return form;
}

async function main() {
  if (!fileArg) {
    console.error('用法: node csdn-upload.mjs "要上传的图片绝对路径"');
    process.exit(1);
  }
  const filePath = path.resolve(fileArg);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    console.error(`文件不存在: ${filePath}`);
    process.exit(1);
  }
  if (!cookie || !xcaKey || !xcaNonce || !xcaSignature || !xcaTimestamp) {
    console.error('请在脚本顶部「凭据配置」区填写 CSDN_COOKIE 和四个 x-ca 字段（或设置对应环境变量）。');
    process.exit(1);
  }

  const ext = path.extname(filePath).slice(1) || 'png';
  console.log(`上传文件: ${filePath}`);

  const data = await requestSignature(ext);
  const host = String(data.host || DEFAULT_HOST).replace(/\/?$/, '/');
  const form = buildForm(data, filePath, ext);

  const res = await fetch(host, {
    method: 'POST',
    headers: {
      accept: 'application/json, text/plain, */*',
      origin: 'https://editor.csdn.net',
      referer: 'https://editor.csdn.net/',
      'user-agent': UA,
    },
    body: form,
  });
  const text = await res.text();
  const url = extractUrl(text);
  if (!url) throw new Error(`上传成功但没解析到 URL: ${text.slice(0, 300)}`);

  console.log('\n图床 URL：');
  console.log(url);
  console.log('\nMarkdown 引用：');
  console.log(`![${path.basename(filePath, path.extname(filePath))}](${url})`);
}

main().catch((e) => { console.error('上传失败:', e.message); process.exitCode = 1; });
