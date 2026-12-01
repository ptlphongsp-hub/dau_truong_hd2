/* ĐẤU TRƯỜNG CẶP ĐÔI – HĐ2 | Tác giả: Phan Trần Lưu Phong
 * Dòng duy nhất cần sửa: link /exec của Apps Script (máy chủ lưu điểm). */
var API_URL = 'https://script.google.com/macros/s/AKfycbwrq7uEQx9VSxSG-C1ZEMcZLDzCctypSs4jI8SAuWlzHVlgiaVGRg1PZ2_tDnJltMdp9Q/exec';

/* Gọi máy chủ: không gửi cookie Google nên không bị lỗi nhiều tài khoản. */
function goiMayChu(fn, args) {
  var ctl = ('AbortController' in window) ? new AbortController() : null;
  var hen = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
  return fetch(API_URL, {
    method: 'POST', body: JSON.stringify({fn: fn, args: args || []}),
    redirect: 'follow', credentials: 'omit', signal: ctl ? ctl.signal : undefined
  }).then(function (r) { return r.json(); }).then(function (r) {
    clearTimeout(hen);
    if (r.err) throw new Error(r.err);
    return r.res;
  }, function (e) { clearTimeout(hen); throw e; });
}
