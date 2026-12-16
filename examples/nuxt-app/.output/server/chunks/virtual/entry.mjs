import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { createRequire } from 'node:module';
import Bt from 'node:http';
import zs from 'node:https';
import st from 'node:zlib';
import me, { PassThrough, pipeline } from 'node:stream';
import { Buffer as Buffer$1 } from 'node:buffer';
import { promisify, deprecate, types } from 'node:util';
import { format } from 'node:url';
import { isIP } from 'node:net';
import { promises, statSync, createReadStream } from 'node:fs';
import { basename } from 'node:path';
import { b as baseURL } from '../routes/renderer.mjs';
import { c as createApp, p as provide, o as onErrorCaptured, d as onServerPrefetch, f as ssrRenderSuspense, u as unref, g as ssrRenderComponent, h as renderVNode, j as createVNode, k as resolveDynamicComponent, s as shallowReactive, r as reactive, l as effectScope, m as hasInjectionContext, n as inject, w as withAsyncContext, q as mergeProps, v as defineComponent, x as resolveComponent, y as withCtx, z as createTextVNode, A as isRef, B as ssrInterpolate, C as toDisplayString, D as ref, E as getCurrentScope, F as getCurrentInstance, G as toRef, H as h, I as watch, J as computed, K as isReadonly, L as useSSRContext, a as isShallow, i as isReactive, t as toRaw } from '../_/vue.mjs';

// \0rolldown/runtime.js
var __require = /* #__PURE__ */ (() => createRequire(globalThis._importMeta_.url))();
// ../../node_modules/.bun/node-fetch-native@1.6.7/node_modules/node-fetch-native/dist/shared/node-fetch-native.DfbY2q-x.mjs
var t = Object.defineProperty;
var o$1 = (e, l) => t(e, "name", {
	value: l,
	configurable: true
});
var n$2 = typeof globalThis < "u" ? globalThis : typeof global < "u" ? global : typeof self < "u" ? self : {};
function f(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
o$1(f, "getDefaultExportFromCjs");
// ../../node_modules/.bun/node-fetch-native@1.6.7/node_modules/node-fetch-native/dist/node.mjs
var Os = Object.defineProperty;
var fi = (i) => {
	throw TypeError(i);
};
var n$1 = (i, o) => Os(i, "name", {
	value: o,
	configurable: true
});
var ci = (i, o, a) => o.has(i) || fi("Cannot " + a);
var O = (i, o, a) => (ci(i, o, "read from private field"), a ? a.call(i) : o.get(i));
var be = (i, o, a) => o.has(i) ? fi("Cannot add the same private member more than once") : o instanceof WeakSet ? o.add(i) : o.set(i, a);
var X = (i, o, a, f) => (ci(i, o, "write to private field"), o.set(i, a), a);
var ve;
var zt;
var bt;
var Cr;
var ze;
var It;
var Ft;
var mt;
var ee;
var yt;
var He;
var Ve;
var gt;
function Us(i) {
	if (!/^data:/i.test(i)) throw new TypeError("`uri` does not appear to be a Data URI (must begin with \"data:\")");
	i = i.replace(/\r?\n/g, "");
	const o = i.indexOf(",");
	if (o === -1 || o <= 4) throw new TypeError("malformed data: URI");
	const a = i.substring(5, o).split(";");
	let f = "", l = false;
	const p = a[0] || "text/plain";
	let h = p;
	for (let A = 1; A < a.length; A++) a[A] === "base64" ? l = true : a[A] && (h += `;${a[A]}`, a[A].indexOf("charset=") === 0 && (f = a[A].substring(8)));
	!a[0] && !f.length && (h += ";charset=US-ASCII", f = "US-ASCII");
	const S = l ? "base64" : "ascii", v = unescape(i.substring(o + 1)), w = Buffer.from(v, S);
	return w.type = p, w.typeFull = h, w.charset = f, w;
}
n$1(Us, "dataUriToBuffer");
var pi = {};
var kt = { exports: {} };
/**
* @license
* web-streams-polyfill v3.3.3
* Copyright 2024 Mattias Buelens, Diwank Singh Tomer and other contributors.
* This code is released under the MIT license.
* SPDX-License-Identifier: MIT
*/ var xs = kt.exports;
var bi;
function Ns() {
	return bi || (bi = 1, function(i, o) {
		(function(a, f) {
			f(o);
		})(xs, function(a) {
			function f() {}
			n$1(f, "noop");
			function l(e) {
				return typeof e == "object" && e !== null || typeof e == "function";
			}
			n$1(l, "typeIsObject");
			const p = f;
			function h(e, t) {
				try {
					Object.defineProperty(e, "name", {
						value: t,
						configurable: !0
					});
				} catch {}
			}
			n$1(h, "setFunctionName");
			const S = Promise, v = Promise.prototype.then, w = Promise.reject.bind(S);
			function A(e) {
				return new S(e);
			}
			n$1(A, "newPromise");
			function T(e) {
				return A((t) => t(e));
			}
			n$1(T, "promiseResolvedWith");
			function b(e) {
				return w(e);
			}
			n$1(b, "promiseRejectedWith");
			function q(e, t, r) {
				return v.call(e, t, r);
			}
			n$1(q, "PerformPromiseThen");
			function g(e, t, r) {
				q(q(e, t, r), void 0, p);
			}
			n$1(g, "uponPromise");
			function V(e, t) {
				g(e, t);
			}
			n$1(V, "uponFulfillment");
			function I(e, t) {
				g(e, void 0, t);
			}
			n$1(I, "uponRejection");
			function F(e, t, r) {
				return q(e, t, r);
			}
			n$1(F, "transformPromiseWith");
			function Q(e) {
				q(e, void 0, p);
			}
			n$1(Q, "setPromiseIsHandledToTrue");
			let ge = n$1((e) => {
				if (typeof queueMicrotask == "function") ge = queueMicrotask;
				else {
					const t = T(void 0);
					ge = n$1((r) => q(t, r), "_queueMicrotask");
				}
				return ge(e);
			}, "_queueMicrotask");
			function z(e, t, r) {
				if (typeof e != "function") throw new TypeError("Argument is not a function");
				return Function.prototype.apply.call(e, t, r);
			}
			n$1(z, "reflectCall");
			function j(e, t, r) {
				try {
					return T(z(e, t, r));
				} catch (s) {
					return b(s);
				}
			}
			n$1(j, "promiseCall");
			const U = 16384, bn = class bn {
				constructor() {
					this._cursor = 0, this._size = 0, this._front = {
						_elements: [],
						_next: void 0
					}, this._back = this._front, this._cursor = 0, this._size = 0;
				}
				get length() {
					return this._size;
				}
				push(t) {
					const r = this._back;
					let s = r;
					r._elements.length === 16383 && (s = {
						_elements: [],
						_next: void 0
					}), r._elements.push(t), s !== r && (this._back = s, r._next = s), ++this._size;
				}
				shift() {
					const t = this._front;
					let r = t;
					const s = this._cursor;
					let u = s + 1;
					const c = t._elements, d = c[s];
					return u === U && (r = t._next, u = 0), --this._size, this._cursor = u, t !== r && (this._front = r), c[s] = void 0, d;
				}
				forEach(t) {
					let r = this._cursor, s = this._front, u = s._elements;
					for (; (r !== u.length || s._next !== void 0) && !(r === u.length && (s = s._next, u = s._elements, r = 0, u.length === 0));) t(u[r]), ++r;
				}
				peek() {
					const t = this._front, r = this._cursor;
					return t._elements[r];
				}
			};
			n$1(bn, "SimpleQueue");
			let D = bn;
			const jt = Symbol("[[AbortSteps]]"), Qn = Symbol("[[ErrorSteps]]"), Ar = Symbol("[[CancelSteps]]"), Br = Symbol("[[PullSteps]]"), kr = Symbol("[[ReleaseSteps]]");
			function Yn(e, t) {
				e._ownerReadableStream = t, t._reader = e, t._state === "readable" ? qr(e) : t._state === "closed" ? xi(e) : Gn(e, t._storedError);
			}
			n$1(Yn, "ReadableStreamReaderGenericInitialize");
			function Wr(e, t) {
				return ie(e._ownerReadableStream, t);
			}
			n$1(Wr, "ReadableStreamReaderGenericCancel");
			function _e(e) {
				const t = e._ownerReadableStream;
				t._state === "readable" ? Or(e, /* @__PURE__ */ new TypeError("Reader was released and can no longer be used to monitor the stream's closedness")) : Ni(e, /* @__PURE__ */ new TypeError("Reader was released and can no longer be used to monitor the stream's closedness")), t._readableStreamController[kr](), t._reader = void 0, e._ownerReadableStream = void 0;
			}
			n$1(_e, "ReadableStreamReaderGenericRelease");
			function Lt(e) {
				return /* @__PURE__ */ new TypeError("Cannot " + e + " a stream using a released reader");
			}
			n$1(Lt, "readerLockException");
			function qr(e) {
				e._closedPromise = A((t, r) => {
					e._closedPromise_resolve = t, e._closedPromise_reject = r;
				});
			}
			n$1(qr, "defaultReaderClosedPromiseInitialize");
			function Gn(e, t) {
				qr(e), Or(e, t);
			}
			n$1(Gn, "defaultReaderClosedPromiseInitializeAsRejected");
			function xi(e) {
				qr(e), Zn(e);
			}
			n$1(xi, "defaultReaderClosedPromiseInitializeAsResolved");
			function Or(e, t) {
				e._closedPromise_reject !== void 0 && (Q(e._closedPromise), e._closedPromise_reject(t), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0);
			}
			n$1(Or, "defaultReaderClosedPromiseReject");
			function Ni(e, t) {
				Gn(e, t);
			}
			n$1(Ni, "defaultReaderClosedPromiseResetToRejected");
			function Zn(e) {
				e._closedPromise_resolve !== void 0 && (e._closedPromise_resolve(void 0), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0);
			}
			n$1(Zn, "defaultReaderClosedPromiseResolve");
			const Kn = Number.isFinite || function(e) {
				return typeof e == "number" && isFinite(e);
			}, Hi = Math.trunc || function(e) {
				return e < 0 ? Math.ceil(e) : Math.floor(e);
			};
			function Vi(e) {
				return typeof e == "object" || typeof e == "function";
			}
			n$1(Vi, "isDictionary");
			function ue(e, t) {
				if (e !== void 0 && !Vi(e)) throw new TypeError(`${t} is not an object.`);
			}
			n$1(ue, "assertDictionary");
			function Z(e, t) {
				if (typeof e != "function") throw new TypeError(`${t} is not a function.`);
			}
			n$1(Z, "assertFunction");
			function Qi(e) {
				return typeof e == "object" && e !== null || typeof e == "function";
			}
			n$1(Qi, "isObject");
			function Jn(e, t) {
				if (!Qi(e)) throw new TypeError(`${t} is not an object.`);
			}
			n$1(Jn, "assertObject");
			function Se(e, t, r) {
				if (e === void 0) throw new TypeError(`Parameter ${t} is required in '${r}'.`);
			}
			n$1(Se, "assertRequiredArgument");
			function zr(e, t, r) {
				if (e === void 0) throw new TypeError(`${t} is required in '${r}'.`);
			}
			n$1(zr, "assertRequiredField");
			function Ir(e) {
				return Number(e);
			}
			n$1(Ir, "convertUnrestrictedDouble");
			function Xn(e) {
				return e === 0 ? 0 : e;
			}
			n$1(Xn, "censorNegativeZero");
			function Yi(e) {
				return Xn(Hi(e));
			}
			n$1(Yi, "integerPart");
			function Fr(e, t) {
				const s = Number.MAX_SAFE_INTEGER;
				let u = Number(e);
				if (u = Xn(u), !Kn(u)) throw new TypeError(`${t} is not a finite number`);
				if (u = Yi(u), u < 0 || u > s) throw new TypeError(`${t} is outside the accepted range of 0 to ${s}, inclusive`);
				return !Kn(u) || u === 0 ? 0 : u;
			}
			n$1(Fr, "convertUnsignedLongLongWithEnforceRange");
			function jr(e, t) {
				if (!We(e)) throw new TypeError(`${t} is not a ReadableStream.`);
			}
			n$1(jr, "assertReadableStream");
			function Qe(e) {
				return new fe(e);
			}
			n$1(Qe, "AcquireReadableStreamDefaultReader");
			function eo(e, t) {
				e._reader._readRequests.push(t);
			}
			n$1(eo, "ReadableStreamAddReadRequest");
			function Lr(e, t, r) {
				const u = e._reader._readRequests.shift();
				r ? u._closeSteps() : u._chunkSteps(t);
			}
			n$1(Lr, "ReadableStreamFulfillReadRequest");
			function $t(e) {
				return e._reader._readRequests.length;
			}
			n$1($t, "ReadableStreamGetNumReadRequests");
			function to(e) {
				const t = e._reader;
				return !(t === void 0 || !Ee(t));
			}
			n$1(to, "ReadableStreamHasDefaultReader");
			const mn = class mn {
				constructor(t) {
					if (Se(t, 1, "ReadableStreamDefaultReader"), jr(t, "First parameter"), qe(t)) throw new TypeError("This stream has already been locked for exclusive reading by another reader");
					Yn(this, t), this._readRequests = new D();
				}
				get closed() {
					return Ee(this) ? this._closedPromise : b(Dt("closed"));
				}
				cancel(t = void 0) {
					return Ee(this) ? this._ownerReadableStream === void 0 ? b(Lt("cancel")) : Wr(this, t) : b(Dt("cancel"));
				}
				read() {
					if (!Ee(this)) return b(Dt("read"));
					if (this._ownerReadableStream === void 0) return b(Lt("read from"));
					let t, r;
					const s = A((c, d) => {
						t = c, r = d;
					});
					return _t(this, {
						_chunkSteps: n$1((c) => t({
							value: c,
							done: false
						}), "_chunkSteps"),
						_closeSteps: n$1(() => t({
							value: void 0,
							done: true
						}), "_closeSteps"),
						_errorSteps: n$1((c) => r(c), "_errorSteps")
					}), s;
				}
				releaseLock() {
					if (!Ee(this)) throw Dt("releaseLock");
					this._ownerReadableStream !== void 0 && Gi(this);
				}
			};
			n$1(mn, "ReadableStreamDefaultReader");
			let fe = mn;
			Object.defineProperties(fe.prototype, {
				cancel: { enumerable: true },
				read: { enumerable: true },
				releaseLock: { enumerable: true },
				closed: { enumerable: true }
			}), h(fe.prototype.cancel, "cancel"), h(fe.prototype.read, "read"), h(fe.prototype.releaseLock, "releaseLock"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(fe.prototype, Symbol.toStringTag, {
				value: "ReadableStreamDefaultReader",
				configurable: true
			});
			function Ee(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_readRequests") ? false : e instanceof fe;
			}
			n$1(Ee, "IsReadableStreamDefaultReader");
			function _t(e, t) {
				const r = e._ownerReadableStream;
				r._disturbed = true, r._state === "closed" ? t._closeSteps() : r._state === "errored" ? t._errorSteps(r._storedError) : r._readableStreamController[Br](t);
			}
			n$1(_t, "ReadableStreamDefaultReaderRead");
			function Gi(e) {
				_e(e);
				ro(e, /* @__PURE__ */ new TypeError("Reader was released"));
			}
			n$1(Gi, "ReadableStreamDefaultReaderRelease");
			function ro(e, t) {
				const r = e._readRequests;
				e._readRequests = new D(), r.forEach((s) => {
					s._errorSteps(t);
				});
			}
			n$1(ro, "ReadableStreamDefaultReaderErrorReadRequests");
			function Dt(e) {
				return /* @__PURE__ */ new TypeError(`ReadableStreamDefaultReader.prototype.${e} can only be used on a ReadableStreamDefaultReader`);
			}
			n$1(Dt, "defaultReaderBrandCheckException");
			const Zi = Object.getPrototypeOf(Object.getPrototypeOf(async function* () {}).prototype), yn = class yn {
				constructor(t, r) {
					this._ongoingPromise = void 0, this._isFinished = false, this._reader = t, this._preventCancel = r;
				}
				next() {
					const t = n$1(() => this._nextSteps(), "nextSteps");
					return this._ongoingPromise = this._ongoingPromise ? F(this._ongoingPromise, t, t) : t(), this._ongoingPromise;
				}
				return(t) {
					const r = n$1(() => this._returnSteps(t), "returnSteps");
					return this._ongoingPromise ? F(this._ongoingPromise, r, r) : r();
				}
				_nextSteps() {
					if (this._isFinished) return Promise.resolve({
						value: void 0,
						done: true
					});
					const t = this._reader;
					let r, s;
					const u = A((d, m) => {
						r = d, s = m;
					});
					return _t(t, {
						_chunkSteps: n$1((d) => {
							this._ongoingPromise = void 0, ge(() => r({
								value: d,
								done: false
							}));
						}, "_chunkSteps"),
						_closeSteps: n$1(() => {
							this._ongoingPromise = void 0, this._isFinished = true, _e(t), r({
								value: void 0,
								done: true
							});
						}, "_closeSteps"),
						_errorSteps: n$1((d) => {
							this._ongoingPromise = void 0, this._isFinished = true, _e(t), s(d);
						}, "_errorSteps")
					}), u;
				}
				_returnSteps(t) {
					if (this._isFinished) return Promise.resolve({
						value: t,
						done: true
					});
					this._isFinished = true;
					const r = this._reader;
					if (!this._preventCancel) {
						const s = Wr(r, t);
						return _e(r), F(s, () => ({
							value: t,
							done: true
						}));
					}
					return _e(r), T({
						value: t,
						done: true
					});
				}
			};
			n$1(yn, "ReadableStreamAsyncIteratorImpl");
			let Mt = yn;
			const no = {
				next() {
					return oo(this) ? this._asyncIteratorImpl.next() : b(io("next"));
				},
				return(e) {
					return oo(this) ? this._asyncIteratorImpl.return(e) : b(io("return"));
				}
			};
			Object.setPrototypeOf(no, Zi);
			function Ki(e, t) {
				const r = Qe(e), s = new Mt(r, t), u = Object.create(no);
				return u._asyncIteratorImpl = s, u;
			}
			n$1(Ki, "AcquireReadableStreamAsyncIterator");
			function oo(e) {
				if (!l(e) || !Object.prototype.hasOwnProperty.call(e, "_asyncIteratorImpl")) return false;
				try {
					return e._asyncIteratorImpl instanceof Mt;
				} catch {
					return false;
				}
			}
			n$1(oo, "IsReadableStreamAsyncIterator");
			function io(e) {
				return /* @__PURE__ */ new TypeError(`ReadableStreamAsyncIterator.${e} can only be used on a ReadableSteamAsyncIterator`);
			}
			n$1(io, "streamAsyncIteratorBrandCheckException");
			const ao = Number.isNaN || function(e) {
				return e !== e;
			};
			var $r, Dr, Mr;
			function St(e) {
				return e.slice();
			}
			n$1(St, "CreateArrayFromList");
			function so(e, t, r, s, u) {
				new Uint8Array(e).set(new Uint8Array(r, s, u), t);
			}
			n$1(so, "CopyDataBlockBytes");
			let we = n$1((e) => (typeof e.transfer == "function" ? we = n$1((t) => t.transfer(), "TransferArrayBuffer") : typeof structuredClone == "function" ? we = n$1((t) => structuredClone(t, { transfer: [t] }), "TransferArrayBuffer") : we = n$1((t) => t, "TransferArrayBuffer"), we(e)), "TransferArrayBuffer"), Ae = n$1((e) => (typeof e.detached == "boolean" ? Ae = n$1((t) => t.detached, "IsDetachedBuffer") : Ae = n$1((t) => t.byteLength === 0, "IsDetachedBuffer"), Ae(e)), "IsDetachedBuffer");
			function lo(e, t, r) {
				if (e.slice) return e.slice(t, r);
				const s = r - t, u = new ArrayBuffer(s);
				return so(u, 0, e, t, s), u;
			}
			n$1(lo, "ArrayBufferSlice");
			function Ut(e, t) {
				const r = e[t];
				if (r != null) {
					if (typeof r != "function") throw new TypeError(`${String(t)} is not a function`);
					return r;
				}
			}
			n$1(Ut, "GetMethod");
			function Ji(e) {
				const t = { [Symbol.iterator]: () => e.iterator }, r = async function* () {
					return yield* t;
				}();
				return {
					iterator: r,
					nextMethod: r.next,
					done: false
				};
			}
			n$1(Ji, "CreateAsyncFromSyncIterator");
			const Ur = (Mr = ($r = Symbol.asyncIterator) !== null && $r !== void 0 ? $r : (Dr = Symbol.for) === null || Dr === void 0 ? void 0 : Dr.call(Symbol, "Symbol.asyncIterator")) !== null && Mr !== void 0 ? Mr : "@@asyncIterator";
			function uo(e, t = "sync", r) {
				if (r === void 0) if (t === "async") {
					if (r = Ut(e, Ur), r === void 0) return Ji(uo(e, "sync", Ut(e, Symbol.iterator)));
				} else r = Ut(e, Symbol.iterator);
				if (r === void 0) throw new TypeError("The object is not iterable");
				const s = z(r, e, []);
				if (!l(s)) throw new TypeError("The iterator method must return an object");
				return {
					iterator: s,
					nextMethod: s.next,
					done: false
				};
			}
			n$1(uo, "GetIterator");
			function Xi(e) {
				const t = z(e.nextMethod, e.iterator, []);
				if (!l(t)) throw new TypeError("The iterator.next() method must return an object");
				return t;
			}
			n$1(Xi, "IteratorNext");
			function ea(e) {
				return !!e.done;
			}
			n$1(ea, "IteratorComplete");
			function ta(e) {
				return e.value;
			}
			n$1(ta, "IteratorValue");
			function ra(e) {
				return !(typeof e != "number" || ao(e) || e < 0);
			}
			n$1(ra, "IsNonNegativeNumber");
			function fo(e) {
				const t = lo(e.buffer, e.byteOffset, e.byteOffset + e.byteLength);
				return new Uint8Array(t);
			}
			n$1(fo, "CloneAsUint8Array");
			function xr(e) {
				const t = e._queue.shift();
				return e._queueTotalSize -= t.size, e._queueTotalSize < 0 && (e._queueTotalSize = 0), t.value;
			}
			n$1(xr, "DequeueValue");
			function Nr(e, t, r) {
				if (!ra(r) || r === 1 / 0) throw new RangeError("Size must be a finite, non-NaN, non-negative number.");
				e._queue.push({
					value: t,
					size: r
				}), e._queueTotalSize += r;
			}
			n$1(Nr, "EnqueueValueWithSize");
			function na(e) {
				return e._queue.peek().value;
			}
			n$1(na, "PeekQueueValue");
			function Be(e) {
				e._queue = new D(), e._queueTotalSize = 0;
			}
			n$1(Be, "ResetQueue");
			function co(e) {
				return e === DataView;
			}
			n$1(co, "isDataViewConstructor");
			function oa(e) {
				return co(e.constructor);
			}
			n$1(oa, "isDataView");
			function ia(e) {
				return co(e) ? 1 : e.BYTES_PER_ELEMENT;
			}
			n$1(ia, "arrayBufferViewElementSize");
			const gn = class gn {
				constructor() {
					throw new TypeError("Illegal constructor");
				}
				get view() {
					if (!Hr(this)) throw Zr("view");
					return this._view;
				}
				respond(t) {
					if (!Hr(this)) throw Zr("respond");
					if (Se(t, 1, "respond"), t = Fr(t, "First parameter"), this._associatedReadableByteStreamController === void 0) throw new TypeError("This BYOB request has been invalidated");
					if (Ae(this._view.buffer)) throw new TypeError("The BYOB request's buffer has been detached and so cannot be used as a response");
					Vt(this._associatedReadableByteStreamController, t);
				}
				respondWithNewView(t) {
					if (!Hr(this)) throw Zr("respondWithNewView");
					if (Se(t, 1, "respondWithNewView"), !ArrayBuffer.isView(t)) throw new TypeError("You can only respond with array buffer views");
					if (this._associatedReadableByteStreamController === void 0) throw new TypeError("This BYOB request has been invalidated");
					if (Ae(t.buffer)) throw new TypeError("The given view's buffer has been detached and so cannot be used as a response");
					Qt(this._associatedReadableByteStreamController, t);
				}
			};
			n$1(gn, "ReadableStreamBYOBRequest");
			let Re = gn;
			Object.defineProperties(Re.prototype, {
				respond: { enumerable: true },
				respondWithNewView: { enumerable: true },
				view: { enumerable: true }
			}), h(Re.prototype.respond, "respond"), h(Re.prototype.respondWithNewView, "respondWithNewView"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(Re.prototype, Symbol.toStringTag, {
				value: "ReadableStreamBYOBRequest",
				configurable: true
			});
			const _n = class _n {
				constructor() {
					throw new TypeError("Illegal constructor");
				}
				get byobRequest() {
					if (!Ie(this)) throw Rt("byobRequest");
					return Gr(this);
				}
				get desiredSize() {
					if (!Ie(this)) throw Rt("desiredSize");
					return Ro(this);
				}
				close() {
					if (!Ie(this)) throw Rt("close");
					if (this._closeRequested) throw new TypeError("The stream has already been closed; do not close it again!");
					const t = this._controlledReadableByteStream._state;
					if (t !== "readable") throw new TypeError(`The stream (in ${t} state) is not in the readable state and cannot be closed`);
					wt(this);
				}
				enqueue(t) {
					if (!Ie(this)) throw Rt("enqueue");
					if (Se(t, 1, "enqueue"), !ArrayBuffer.isView(t)) throw new TypeError("chunk must be an array buffer view");
					if (t.byteLength === 0) throw new TypeError("chunk must have non-zero byteLength");
					if (t.buffer.byteLength === 0) throw new TypeError("chunk's buffer must have non-zero byteLength");
					if (this._closeRequested) throw new TypeError("stream is closed or draining");
					const r = this._controlledReadableByteStream._state;
					if (r !== "readable") throw new TypeError(`The stream (in ${r} state) is not in the readable state and cannot be enqueued to`);
					Ht(this, t);
				}
				error(t = void 0) {
					if (!Ie(this)) throw Rt("error");
					K(this, t);
				}
				[Ar](t) {
					ho(this), Be(this);
					const r = this._cancelAlgorithm(t);
					return Nt(this), r;
				}
				[Br](t) {
					const r = this._controlledReadableByteStream;
					if (this._queueTotalSize > 0) {
						wo(this, t);
						return;
					}
					const s = this._autoAllocateChunkSize;
					if (s !== void 0) {
						let u;
						try {
							u = new ArrayBuffer(s);
						} catch (d) {
							t._errorSteps(d);
							return;
						}
						const c = {
							buffer: u,
							bufferByteLength: s,
							byteOffset: 0,
							byteLength: s,
							bytesFilled: 0,
							minimumFill: 1,
							elementSize: 1,
							viewConstructor: Uint8Array,
							readerType: "default"
						};
						this._pendingPullIntos.push(c);
					}
					eo(r, t), Fe(this);
				}
				[kr]() {
					if (this._pendingPullIntos.length > 0) {
						const t = this._pendingPullIntos.peek();
						t.readerType = "none", this._pendingPullIntos = new D(), this._pendingPullIntos.push(t);
					}
				}
			};
			n$1(_n, "ReadableByteStreamController");
			let te = _n;
			Object.defineProperties(te.prototype, {
				close: { enumerable: true },
				enqueue: { enumerable: true },
				error: { enumerable: true },
				byobRequest: { enumerable: true },
				desiredSize: { enumerable: true }
			}), h(te.prototype.close, "close"), h(te.prototype.enqueue, "enqueue"), h(te.prototype.error, "error"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(te.prototype, Symbol.toStringTag, {
				value: "ReadableByteStreamController",
				configurable: true
			});
			function Ie(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledReadableByteStream") ? false : e instanceof te;
			}
			n$1(Ie, "IsReadableByteStreamController");
			function Hr(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_associatedReadableByteStreamController") ? false : e instanceof Re;
			}
			n$1(Hr, "IsReadableStreamBYOBRequest");
			function Fe(e) {
				if (!fa(e)) return;
				if (e._pulling) {
					e._pullAgain = true;
					return;
				}
				e._pulling = true;
				g(e._pullAlgorithm(), () => (e._pulling = false, e._pullAgain && (e._pullAgain = false, Fe(e)), null), (s) => (K(e, s), null));
			}
			n$1(Fe, "ReadableByteStreamControllerCallPullIfNeeded");
			function ho(e) {
				Qr(e), e._pendingPullIntos = new D();
			}
			n$1(ho, "ReadableByteStreamControllerClearPendingPullIntos");
			function Vr(e, t) {
				let r = false;
				e._state === "closed" && (r = true);
				const s = po(t);
				t.readerType === "default" ? Lr(e, s, r) : ma(e, s, r);
			}
			n$1(Vr, "ReadableByteStreamControllerCommitPullIntoDescriptor");
			function po(e) {
				const t = e.bytesFilled, r = e.elementSize;
				return new e.viewConstructor(e.buffer, e.byteOffset, t / r);
			}
			n$1(po, "ReadableByteStreamControllerConvertPullIntoDescriptor");
			function xt(e, t, r, s) {
				e._queue.push({
					buffer: t,
					byteOffset: r,
					byteLength: s
				}), e._queueTotalSize += s;
			}
			n$1(xt, "ReadableByteStreamControllerEnqueueChunkToQueue");
			function bo(e, t, r, s) {
				let u;
				try {
					u = lo(t, r, r + s);
				} catch (c) {
					throw K(e, c), c;
				}
				xt(e, u, 0, s);
			}
			n$1(bo, "ReadableByteStreamControllerEnqueueClonedChunkToQueue");
			function mo(e, t) {
				t.bytesFilled > 0 && bo(e, t.buffer, t.byteOffset, t.bytesFilled), Ye(e);
			}
			n$1(mo, "ReadableByteStreamControllerEnqueueDetachedPullIntoToQueue");
			function yo(e, t) {
				const r = Math.min(e._queueTotalSize, t.byteLength - t.bytesFilled), s = t.bytesFilled + r;
				let u = r, c = false;
				const m = s - s % t.elementSize;
				m >= t.minimumFill && (u = m - t.bytesFilled, c = true);
				const R = e._queue;
				for (; u > 0;) {
					const y = R.peek(), C = Math.min(u, y.byteLength), P = t.byteOffset + t.bytesFilled;
					so(t.buffer, P, y.buffer, y.byteOffset, C), y.byteLength === C ? R.shift() : (y.byteOffset += C, y.byteLength -= C), e._queueTotalSize -= C, go(e, C, t), u -= C;
				}
				return c;
			}
			n$1(yo, "ReadableByteStreamControllerFillPullIntoDescriptorFromQueue");
			function go(e, t, r) {
				r.bytesFilled += t;
			}
			n$1(go, "ReadableByteStreamControllerFillHeadPullIntoDescriptor");
			function _o(e) {
				e._queueTotalSize === 0 && e._closeRequested ? (Nt(e), At(e._controlledReadableByteStream)) : Fe(e);
			}
			n$1(_o, "ReadableByteStreamControllerHandleQueueDrain");
			function Qr(e) {
				e._byobRequest !== null && (e._byobRequest._associatedReadableByteStreamController = void 0, e._byobRequest._view = null, e._byobRequest = null);
			}
			n$1(Qr, "ReadableByteStreamControllerInvalidateBYOBRequest");
			function Yr(e) {
				for (; e._pendingPullIntos.length > 0;) {
					if (e._queueTotalSize === 0) return;
					const t = e._pendingPullIntos.peek();
					yo(e, t) && (Ye(e), Vr(e._controlledReadableByteStream, t));
				}
			}
			n$1(Yr, "ReadableByteStreamControllerProcessPullIntoDescriptorsUsingQueue");
			function aa(e) {
				const t = e._controlledReadableByteStream._reader;
				for (; t._readRequests.length > 0;) {
					if (e._queueTotalSize === 0) return;
					wo(e, t._readRequests.shift());
				}
			}
			n$1(aa, "ReadableByteStreamControllerProcessReadRequestsUsingQueue");
			function sa(e, t, r, s) {
				const u = e._controlledReadableByteStream, c = t.constructor, d = ia(c), { byteOffset: m, byteLength: R } = t, y = r * d;
				let C;
				try {
					C = we(t.buffer);
				} catch (B) {
					s._errorSteps(B);
					return;
				}
				const P = {
					buffer: C,
					bufferByteLength: C.byteLength,
					byteOffset: m,
					byteLength: R,
					bytesFilled: 0,
					minimumFill: y,
					elementSize: d,
					viewConstructor: c,
					readerType: "byob"
				};
				if (e._pendingPullIntos.length > 0) {
					e._pendingPullIntos.push(P), Po(u, s);
					return;
				}
				if (u._state === "closed") {
					const B = new c(P.buffer, P.byteOffset, 0);
					s._closeSteps(B);
					return;
				}
				if (e._queueTotalSize > 0) {
					if (yo(e, P)) {
						const B = po(P);
						_o(e), s._chunkSteps(B);
						return;
					}
					if (e._closeRequested) {
						const B = /* @__PURE__ */ new TypeError("Insufficient bytes to fill elements in the given buffer");
						K(e, B), s._errorSteps(B);
						return;
					}
				}
				e._pendingPullIntos.push(P), Po(u, s), Fe(e);
			}
			n$1(sa, "ReadableByteStreamControllerPullInto");
			function la(e, t) {
				t.readerType === "none" && Ye(e);
				const r = e._controlledReadableByteStream;
				if (Kr(r)) for (; vo(r) > 0;) Vr(r, Ye(e));
			}
			n$1(la, "ReadableByteStreamControllerRespondInClosedState");
			function ua(e, t, r) {
				if (go(e, t, r), r.readerType === "none") {
					mo(e, r), Yr(e);
					return;
				}
				if (r.bytesFilled < r.minimumFill) return;
				Ye(e);
				const s = r.bytesFilled % r.elementSize;
				if (s > 0) {
					const u = r.byteOffset + r.bytesFilled;
					bo(e, r.buffer, u - s, s);
				}
				r.bytesFilled -= s, Vr(e._controlledReadableByteStream, r), Yr(e);
			}
			n$1(ua, "ReadableByteStreamControllerRespondInReadableState");
			function So(e, t) {
				const r = e._pendingPullIntos.peek();
				Qr(e), e._controlledReadableByteStream._state === "closed" ? la(e, r) : ua(e, t, r), Fe(e);
			}
			n$1(So, "ReadableByteStreamControllerRespondInternal");
			function Ye(e) {
				return e._pendingPullIntos.shift();
			}
			n$1(Ye, "ReadableByteStreamControllerShiftPendingPullInto");
			function fa(e) {
				const t = e._controlledReadableByteStream;
				return t._state !== "readable" || e._closeRequested || !e._started ? false : !!(to(t) && $t(t) > 0 || Kr(t) && vo(t) > 0 || Ro(e) > 0);
			}
			n$1(fa, "ReadableByteStreamControllerShouldCallPull");
			function Nt(e) {
				e._pullAlgorithm = void 0, e._cancelAlgorithm = void 0;
			}
			n$1(Nt, "ReadableByteStreamControllerClearAlgorithms");
			function wt(e) {
				const t = e._controlledReadableByteStream;
				if (!(e._closeRequested || t._state !== "readable")) {
					if (e._queueTotalSize > 0) {
						e._closeRequested = true;
						return;
					}
					if (e._pendingPullIntos.length > 0) {
						const r = e._pendingPullIntos.peek();
						if (r.bytesFilled % r.elementSize !== 0) {
							const s = /* @__PURE__ */ new TypeError("Insufficient bytes to fill elements in the given buffer");
							throw K(e, s), s;
						}
					}
					Nt(e), At(t);
				}
			}
			n$1(wt, "ReadableByteStreamControllerClose");
			function Ht(e, t) {
				const r = e._controlledReadableByteStream;
				if (e._closeRequested || r._state !== "readable") return;
				const { buffer: s, byteOffset: u, byteLength: c } = t;
				if (Ae(s)) throw new TypeError("chunk's buffer is detached and so cannot be enqueued");
				const d = we(s);
				if (e._pendingPullIntos.length > 0) {
					const m = e._pendingPullIntos.peek();
					if (Ae(m.buffer)) throw new TypeError("The BYOB request's buffer has been detached and so cannot be filled with an enqueued chunk");
					Qr(e), m.buffer = we(m.buffer), m.readerType === "none" && mo(e, m);
				}
				if (to(r)) if (aa(e), $t(r) === 0) xt(e, d, u, c);
				else {
					e._pendingPullIntos.length > 0 && Ye(e);
					Lr(r, new Uint8Array(d, u, c), false);
				}
				else Kr(r) ? (xt(e, d, u, c), Yr(e)) : xt(e, d, u, c);
				Fe(e);
			}
			n$1(Ht, "ReadableByteStreamControllerEnqueue");
			function K(e, t) {
				const r = e._controlledReadableByteStream;
				r._state === "readable" && (ho(e), Be(e), Nt(e), Zo(r, t));
			}
			n$1(K, "ReadableByteStreamControllerError");
			function wo(e, t) {
				const r = e._queue.shift();
				e._queueTotalSize -= r.byteLength, _o(e);
				const s = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
				t._chunkSteps(s);
			}
			n$1(wo, "ReadableByteStreamControllerFillReadRequestFromQueue");
			function Gr(e) {
				if (e._byobRequest === null && e._pendingPullIntos.length > 0) {
					const t = e._pendingPullIntos.peek(), r = new Uint8Array(t.buffer, t.byteOffset + t.bytesFilled, t.byteLength - t.bytesFilled), s = Object.create(Re.prototype);
					da(s, e, r), e._byobRequest = s;
				}
				return e._byobRequest;
			}
			n$1(Gr, "ReadableByteStreamControllerGetBYOBRequest");
			function Ro(e) {
				const t = e._controlledReadableByteStream._state;
				return t === "errored" ? null : t === "closed" ? 0 : e._strategyHWM - e._queueTotalSize;
			}
			n$1(Ro, "ReadableByteStreamControllerGetDesiredSize");
			function Vt(e, t) {
				const r = e._pendingPullIntos.peek();
				if (e._controlledReadableByteStream._state === "closed") {
					if (t !== 0) throw new TypeError("bytesWritten must be 0 when calling respond() on a closed stream");
				} else {
					if (t === 0) throw new TypeError("bytesWritten must be greater than 0 when calling respond() on a readable stream");
					if (r.bytesFilled + t > r.byteLength) throw new RangeError("bytesWritten out of range");
				}
				r.buffer = we(r.buffer), So(e, t);
			}
			n$1(Vt, "ReadableByteStreamControllerRespond");
			function Qt(e, t) {
				const r = e._pendingPullIntos.peek();
				if (e._controlledReadableByteStream._state === "closed") {
					if (t.byteLength !== 0) throw new TypeError("The view's length must be 0 when calling respondWithNewView() on a closed stream");
				} else if (t.byteLength === 0) throw new TypeError("The view's length must be greater than 0 when calling respondWithNewView() on a readable stream");
				if (r.byteOffset + r.bytesFilled !== t.byteOffset) throw new RangeError("The region specified by view does not match byobRequest");
				if (r.bufferByteLength !== t.buffer.byteLength) throw new RangeError("The buffer of view has different capacity than byobRequest");
				if (r.bytesFilled + t.byteLength > r.byteLength) throw new RangeError("The region specified by view is larger than byobRequest");
				const u = t.byteLength;
				r.buffer = we(t.buffer), So(e, u);
			}
			n$1(Qt, "ReadableByteStreamControllerRespondWithNewView");
			function To(e, t, r, s, u, c, d) {
				t._controlledReadableByteStream = e, t._pullAgain = false, t._pulling = false, t._byobRequest = null, t._queue = t._queueTotalSize = void 0, Be(t), t._closeRequested = false, t._started = false, t._strategyHWM = c, t._pullAlgorithm = s, t._cancelAlgorithm = u, t._autoAllocateChunkSize = d, t._pendingPullIntos = new D(), e._readableStreamController = t;
				g(T(r()), () => (t._started = true, Fe(t), null), (R) => (K(t, R), null));
			}
			n$1(To, "SetUpReadableByteStreamController");
			function ca(e, t, r) {
				const s = Object.create(te.prototype);
				let u, c, d;
				t.start !== void 0 ? u = n$1(() => t.start(s), "startAlgorithm") : u = n$1(() => {}, "startAlgorithm"), t.pull !== void 0 ? c = n$1(() => t.pull(s), "pullAlgorithm") : c = n$1(() => T(void 0), "pullAlgorithm"), t.cancel !== void 0 ? d = n$1((R) => t.cancel(R), "cancelAlgorithm") : d = n$1(() => T(void 0), "cancelAlgorithm");
				const m = t.autoAllocateChunkSize;
				if (m === 0) throw new TypeError("autoAllocateChunkSize must be greater than 0");
				To(e, s, u, c, d, r, m);
			}
			n$1(ca, "SetUpReadableByteStreamControllerFromUnderlyingSource");
			function da(e, t, r) {
				e._associatedReadableByteStreamController = t, e._view = r;
			}
			n$1(da, "SetUpReadableStreamBYOBRequest");
			function Zr(e) {
				return /* @__PURE__ */ new TypeError(`ReadableStreamBYOBRequest.prototype.${e} can only be used on a ReadableStreamBYOBRequest`);
			}
			n$1(Zr, "byobRequestBrandCheckException");
			function Rt(e) {
				return /* @__PURE__ */ new TypeError(`ReadableByteStreamController.prototype.${e} can only be used on a ReadableByteStreamController`);
			}
			n$1(Rt, "byteStreamControllerBrandCheckException");
			function ha(e, t) {
				ue(e, t);
				const r = e?.mode;
				return { mode: r === void 0 ? void 0 : pa(r, `${t} has member 'mode' that`) };
			}
			n$1(ha, "convertReaderOptions");
			function pa(e, t) {
				if (e = `${e}`, e !== "byob") throw new TypeError(`${t} '${e}' is not a valid enumeration value for ReadableStreamReaderMode`);
				return e;
			}
			n$1(pa, "convertReadableStreamReaderMode");
			function ba(e, t) {
				var r;
				ue(e, t);
				return { min: Fr((r = e?.min) !== null && r !== void 0 ? r : 1, `${t} has member 'min' that`) };
			}
			n$1(ba, "convertByobReadOptions");
			function Co(e) {
				return new ce(e);
			}
			n$1(Co, "AcquireReadableStreamBYOBReader");
			function Po(e, t) {
				e._reader._readIntoRequests.push(t);
			}
			n$1(Po, "ReadableStreamAddReadIntoRequest");
			function ma(e, t, r) {
				const u = e._reader._readIntoRequests.shift();
				r ? u._closeSteps(t) : u._chunkSteps(t);
			}
			n$1(ma, "ReadableStreamFulfillReadIntoRequest");
			function vo(e) {
				return e._reader._readIntoRequests.length;
			}
			n$1(vo, "ReadableStreamGetNumReadIntoRequests");
			function Kr(e) {
				const t = e._reader;
				return !(t === void 0 || !je(t));
			}
			n$1(Kr, "ReadableStreamHasBYOBReader");
			const Sn = class Sn {
				constructor(t) {
					if (Se(t, 1, "ReadableStreamBYOBReader"), jr(t, "First parameter"), qe(t)) throw new TypeError("This stream has already been locked for exclusive reading by another reader");
					if (!Ie(t._readableStreamController)) throw new TypeError("Cannot construct a ReadableStreamBYOBReader for a stream not constructed with a byte source");
					Yn(this, t), this._readIntoRequests = new D();
				}
				get closed() {
					return je(this) ? this._closedPromise : b(Yt("closed"));
				}
				cancel(t = void 0) {
					return je(this) ? this._ownerReadableStream === void 0 ? b(Lt("cancel")) : Wr(this, t) : b(Yt("cancel"));
				}
				read(t, r = {}) {
					if (!je(this)) return b(Yt("read"));
					if (!ArrayBuffer.isView(t)) return b(/* @__PURE__ */ new TypeError("view must be an array buffer view"));
					if (t.byteLength === 0) return b(/* @__PURE__ */ new TypeError("view must have non-zero byteLength"));
					if (t.buffer.byteLength === 0) return b(/* @__PURE__ */ new TypeError("view's buffer must have non-zero byteLength"));
					if (Ae(t.buffer)) return b(/* @__PURE__ */ new TypeError("view's buffer has been detached"));
					let s;
					try {
						s = ba(r, "options");
					} catch (y) {
						return b(y);
					}
					const u = s.min;
					if (u === 0) return b(/* @__PURE__ */ new TypeError("options.min must be greater than 0"));
					if (oa(t)) {
						if (u > t.byteLength) return b(/* @__PURE__ */ new RangeError("options.min must be less than or equal to view's byteLength"));
					} else if (u > t.length) return b(/* @__PURE__ */ new RangeError("options.min must be less than or equal to view's length"));
					if (this._ownerReadableStream === void 0) return b(Lt("read from"));
					let c, d;
					const m = A((y, C) => {
						c = y, d = C;
					});
					return Eo(this, t, u, {
						_chunkSteps: n$1((y) => c({
							value: y,
							done: false
						}), "_chunkSteps"),
						_closeSteps: n$1((y) => c({
							value: y,
							done: true
						}), "_closeSteps"),
						_errorSteps: n$1((y) => d(y), "_errorSteps")
					}), m;
				}
				releaseLock() {
					if (!je(this)) throw Yt("releaseLock");
					this._ownerReadableStream !== void 0 && ya(this);
				}
			};
			n$1(Sn, "ReadableStreamBYOBReader");
			let ce = Sn;
			Object.defineProperties(ce.prototype, {
				cancel: { enumerable: true },
				read: { enumerable: true },
				releaseLock: { enumerable: true },
				closed: { enumerable: true }
			}), h(ce.prototype.cancel, "cancel"), h(ce.prototype.read, "read"), h(ce.prototype.releaseLock, "releaseLock"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(ce.prototype, Symbol.toStringTag, {
				value: "ReadableStreamBYOBReader",
				configurable: true
			});
			function je(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_readIntoRequests") ? false : e instanceof ce;
			}
			n$1(je, "IsReadableStreamBYOBReader");
			function Eo(e, t, r, s) {
				const u = e._ownerReadableStream;
				u._disturbed = true, u._state === "errored" ? s._errorSteps(u._storedError) : sa(u._readableStreamController, t, r, s);
			}
			n$1(Eo, "ReadableStreamBYOBReaderRead");
			function ya(e) {
				_e(e);
				Ao(e, /* @__PURE__ */ new TypeError("Reader was released"));
			}
			n$1(ya, "ReadableStreamBYOBReaderRelease");
			function Ao(e, t) {
				const r = e._readIntoRequests;
				e._readIntoRequests = new D(), r.forEach((s) => {
					s._errorSteps(t);
				});
			}
			n$1(Ao, "ReadableStreamBYOBReaderErrorReadIntoRequests");
			function Yt(e) {
				return /* @__PURE__ */ new TypeError(`ReadableStreamBYOBReader.prototype.${e} can only be used on a ReadableStreamBYOBReader`);
			}
			n$1(Yt, "byobReaderBrandCheckException");
			function Tt(e, t) {
				const { highWaterMark: r } = e;
				if (r === void 0) return t;
				if (ao(r) || r < 0) throw new RangeError("Invalid highWaterMark");
				return r;
			}
			n$1(Tt, "ExtractHighWaterMark");
			function Gt(e) {
				const { size: t } = e;
				return t || (() => 1);
			}
			n$1(Gt, "ExtractSizeAlgorithm");
			function Zt(e, t) {
				ue(e, t);
				const r = e?.highWaterMark, s = e?.size;
				return {
					highWaterMark: r === void 0 ? void 0 : Ir(r),
					size: s === void 0 ? void 0 : ga(s, `${t} has member 'size' that`)
				};
			}
			n$1(Zt, "convertQueuingStrategy");
			function ga(e, t) {
				return Z(e, t), (r) => Ir(e(r));
			}
			n$1(ga, "convertQueuingStrategySize");
			function _a(e, t) {
				ue(e, t);
				const r = e?.abort, s = e?.close, u = e?.start, c = e?.type, d = e?.write;
				return {
					abort: r === void 0 ? void 0 : Sa(r, e, `${t} has member 'abort' that`),
					close: s === void 0 ? void 0 : wa(s, e, `${t} has member 'close' that`),
					start: u === void 0 ? void 0 : Ra(u, e, `${t} has member 'start' that`),
					write: d === void 0 ? void 0 : Ta(d, e, `${t} has member 'write' that`),
					type: c
				};
			}
			n$1(_a, "convertUnderlyingSink");
			function Sa(e, t, r) {
				return Z(e, r), (s) => j(e, t, [s]);
			}
			n$1(Sa, "convertUnderlyingSinkAbortCallback");
			function wa(e, t, r) {
				return Z(e, r), () => j(e, t, []);
			}
			n$1(wa, "convertUnderlyingSinkCloseCallback");
			function Ra(e, t, r) {
				return Z(e, r), (s) => z(e, t, [s]);
			}
			n$1(Ra, "convertUnderlyingSinkStartCallback");
			function Ta(e, t, r) {
				return Z(e, r), (s, u) => j(e, t, [s, u]);
			}
			n$1(Ta, "convertUnderlyingSinkWriteCallback");
			function Bo(e, t) {
				if (!Ge(e)) throw new TypeError(`${t} is not a WritableStream.`);
			}
			n$1(Bo, "assertWritableStream");
			function Ca(e) {
				if (typeof e != "object" || e === null) return false;
				try {
					return typeof e.aborted == "boolean";
				} catch {
					return false;
				}
			}
			n$1(Ca, "isAbortSignal");
			const Pa = typeof AbortController == "function";
			function va() {
				if (Pa) return new AbortController();
			}
			n$1(va, "createAbortController");
			const wn = class wn {
				constructor(t = {}, r = {}) {
					t === void 0 ? t = null : Jn(t, "First parameter");
					const s = Zt(r, "Second parameter"), u = _a(t, "First parameter");
					if (Wo(this), u.type !== void 0) throw new RangeError("Invalid type is specified");
					const d = Gt(s), m = Tt(s, 1);
					Da(this, u, m, d);
				}
				get locked() {
					if (!Ge(this)) throw tr("locked");
					return Ze(this);
				}
				abort(t = void 0) {
					return Ge(this) ? Ze(this) ? b(/* @__PURE__ */ new TypeError("Cannot abort a stream that already has a writer")) : Kt(this, t) : b(tr("abort"));
				}
				close() {
					return Ge(this) ? Ze(this) ? b(/* @__PURE__ */ new TypeError("Cannot close a stream that already has a writer")) : he(this) ? b(/* @__PURE__ */ new TypeError("Cannot close an already-closing stream")) : qo(this) : b(tr("close"));
				}
				getWriter() {
					if (!Ge(this)) throw tr("getWriter");
					return ko(this);
				}
			};
			n$1(wn, "WritableStream");
			let de = wn;
			Object.defineProperties(de.prototype, {
				abort: { enumerable: true },
				close: { enumerable: true },
				getWriter: { enumerable: true },
				locked: { enumerable: true }
			}), h(de.prototype.abort, "abort"), h(de.prototype.close, "close"), h(de.prototype.getWriter, "getWriter"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(de.prototype, Symbol.toStringTag, {
				value: "WritableStream",
				configurable: true
			});
			function ko(e) {
				return new re(e);
			}
			n$1(ko, "AcquireWritableStreamDefaultWriter");
			function Ea(e, t, r, s, u = 1, c = () => 1) {
				const d = Object.create(de.prototype);
				Wo(d);
				return Lo(d, Object.create(ke.prototype), e, t, r, s, u, c), d;
			}
			n$1(Ea, "CreateWritableStream");
			function Wo(e) {
				e._state = "writable", e._storedError = void 0, e._writer = void 0, e._writableStreamController = void 0, e._writeRequests = new D(), e._inFlightWriteRequest = void 0, e._closeRequest = void 0, e._inFlightCloseRequest = void 0, e._pendingAbortRequest = void 0, e._backpressure = false;
			}
			n$1(Wo, "InitializeWritableStream");
			function Ge(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_writableStreamController") ? false : e instanceof de;
			}
			n$1(Ge, "IsWritableStream");
			function Ze(e) {
				return e._writer !== void 0;
			}
			n$1(Ze, "IsWritableStreamLocked");
			function Kt(e, t) {
				var r;
				if (e._state === "closed" || e._state === "errored") return T(void 0);
				e._writableStreamController._abortReason = t, (r = e._writableStreamController._abortController) === null || r === void 0 || r.abort(t);
				const s = e._state;
				if (s === "closed" || s === "errored") return T(void 0);
				if (e._pendingAbortRequest !== void 0) return e._pendingAbortRequest._promise;
				let u = false;
				s === "erroring" && (u = true, t = void 0);
				const c = A((d, m) => {
					e._pendingAbortRequest = {
						_promise: void 0,
						_resolve: d,
						_reject: m,
						_reason: t,
						_wasAlreadyErroring: u
					};
				});
				return e._pendingAbortRequest._promise = c, u || Xr(e, t), c;
			}
			n$1(Kt, "WritableStreamAbort");
			function qo(e) {
				const t = e._state;
				if (t === "closed" || t === "errored") return b(/* @__PURE__ */ new TypeError(`The stream (in ${t} state) is not in the writable state and cannot be closed`));
				const r = A((u, c) => {
					e._closeRequest = {
						_resolve: u,
						_reject: c
					};
				}), s = e._writer;
				return s !== void 0 && e._backpressure && t === "writable" && ln(s), Ma(e._writableStreamController), r;
			}
			n$1(qo, "WritableStreamClose");
			function Aa(e) {
				return A((r, s) => {
					const u = {
						_resolve: r,
						_reject: s
					};
					e._writeRequests.push(u);
				});
			}
			n$1(Aa, "WritableStreamAddWriteRequest");
			function Jr(e, t) {
				if (e._state === "writable") {
					Xr(e, t);
					return;
				}
				en(e);
			}
			n$1(Jr, "WritableStreamDealWithRejection");
			function Xr(e, t) {
				const r = e._writableStreamController;
				e._state = "erroring", e._storedError = t;
				const s = e._writer;
				s !== void 0 && zo(s, t), !Oa(e) && r._started && en(e);
			}
			n$1(Xr, "WritableStreamStartErroring");
			function en(e) {
				e._state = "errored", e._writableStreamController[Qn]();
				const t = e._storedError;
				if (e._writeRequests.forEach((u) => {
					u._reject(t);
				}), e._writeRequests = new D(), e._pendingAbortRequest === void 0) {
					Jt(e);
					return;
				}
				const r = e._pendingAbortRequest;
				if (e._pendingAbortRequest = void 0, r._wasAlreadyErroring) {
					r._reject(t), Jt(e);
					return;
				}
				g(e._writableStreamController[jt](r._reason), () => (r._resolve(), Jt(e), null), (u) => (r._reject(u), Jt(e), null));
			}
			n$1(en, "WritableStreamFinishErroring");
			function Ba(e) {
				e._inFlightWriteRequest._resolve(void 0), e._inFlightWriteRequest = void 0;
			}
			n$1(Ba, "WritableStreamFinishInFlightWrite");
			function ka(e, t) {
				e._inFlightWriteRequest._reject(t), e._inFlightWriteRequest = void 0, Jr(e, t);
			}
			n$1(ka, "WritableStreamFinishInFlightWriteWithError");
			function Wa(e) {
				e._inFlightCloseRequest._resolve(void 0), e._inFlightCloseRequest = void 0, e._state === "erroring" && (e._storedError = void 0, e._pendingAbortRequest !== void 0 && (e._pendingAbortRequest._resolve(), e._pendingAbortRequest = void 0)), e._state = "closed";
				const r = e._writer;
				r !== void 0 && Uo(r);
			}
			n$1(Wa, "WritableStreamFinishInFlightClose");
			function qa(e, t) {
				e._inFlightCloseRequest._reject(t), e._inFlightCloseRequest = void 0, e._pendingAbortRequest !== void 0 && (e._pendingAbortRequest._reject(t), e._pendingAbortRequest = void 0), Jr(e, t);
			}
			n$1(qa, "WritableStreamFinishInFlightCloseWithError");
			function he(e) {
				return !(e._closeRequest === void 0 && e._inFlightCloseRequest === void 0);
			}
			n$1(he, "WritableStreamCloseQueuedOrInFlight");
			function Oa(e) {
				return !(e._inFlightWriteRequest === void 0 && e._inFlightCloseRequest === void 0);
			}
			n$1(Oa, "WritableStreamHasOperationMarkedInFlight");
			function za(e) {
				e._inFlightCloseRequest = e._closeRequest, e._closeRequest = void 0;
			}
			n$1(za, "WritableStreamMarkCloseRequestInFlight");
			function Ia(e) {
				e._inFlightWriteRequest = e._writeRequests.shift();
			}
			n$1(Ia, "WritableStreamMarkFirstWriteRequestInFlight");
			function Jt(e) {
				e._closeRequest !== void 0 && (e._closeRequest._reject(e._storedError), e._closeRequest = void 0);
				const t = e._writer;
				t !== void 0 && an(t, e._storedError);
			}
			n$1(Jt, "WritableStreamRejectCloseAndClosedPromiseIfNeeded");
			function tn(e, t) {
				const r = e._writer;
				r !== void 0 && t !== e._backpressure && (t ? Ya(r) : ln(r)), e._backpressure = t;
			}
			n$1(tn, "WritableStreamUpdateBackpressure");
			const Rn = class Rn {
				constructor(t) {
					if (Se(t, 1, "WritableStreamDefaultWriter"), Bo(t, "First parameter"), Ze(t)) throw new TypeError("This stream has already been locked for exclusive writing by another writer");
					this._ownerWritableStream = t, t._writer = this;
					const r = t._state;
					if (r === "writable") !he(t) && t._backpressure ? nr(this) : xo(this), rr(this);
					else if (r === "erroring") sn(this, t._storedError), rr(this);
					else if (r === "closed") xo(this), Va(this);
					else {
						const s = t._storedError;
						sn(this, s), Mo(this, s);
					}
				}
				get closed() {
					return Le(this) ? this._closedPromise : b($e("closed"));
				}
				get desiredSize() {
					if (!Le(this)) throw $e("desiredSize");
					if (this._ownerWritableStream === void 0) throw Pt("desiredSize");
					return $a(this);
				}
				get ready() {
					return Le(this) ? this._readyPromise : b($e("ready"));
				}
				abort(t = void 0) {
					return Le(this) ? this._ownerWritableStream === void 0 ? b(Pt("abort")) : Fa(this, t) : b($e("abort"));
				}
				close() {
					if (!Le(this)) return b($e("close"));
					const t = this._ownerWritableStream;
					return t === void 0 ? b(Pt("close")) : he(t) ? b(/* @__PURE__ */ new TypeError("Cannot close an already-closing stream")) : Oo(this);
				}
				releaseLock() {
					if (!Le(this)) throw $e("releaseLock");
					this._ownerWritableStream !== void 0 && Io(this);
				}
				write(t = void 0) {
					return Le(this) ? this._ownerWritableStream === void 0 ? b(Pt("write to")) : Fo(this, t) : b($e("write"));
				}
			};
			n$1(Rn, "WritableStreamDefaultWriter");
			let re = Rn;
			Object.defineProperties(re.prototype, {
				abort: { enumerable: true },
				close: { enumerable: true },
				releaseLock: { enumerable: true },
				write: { enumerable: true },
				closed: { enumerable: true },
				desiredSize: { enumerable: true },
				ready: { enumerable: true }
			}), h(re.prototype.abort, "abort"), h(re.prototype.close, "close"), h(re.prototype.releaseLock, "releaseLock"), h(re.prototype.write, "write"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(re.prototype, Symbol.toStringTag, {
				value: "WritableStreamDefaultWriter",
				configurable: true
			});
			function Le(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_ownerWritableStream") ? false : e instanceof re;
			}
			n$1(Le, "IsWritableStreamDefaultWriter");
			function Fa(e, t) {
				return Kt(e._ownerWritableStream, t);
			}
			n$1(Fa, "WritableStreamDefaultWriterAbort");
			function Oo(e) {
				return qo(e._ownerWritableStream);
			}
			n$1(Oo, "WritableStreamDefaultWriterClose");
			function ja(e) {
				const t = e._ownerWritableStream, r = t._state;
				return he(t) || r === "closed" ? T(void 0) : r === "errored" ? b(t._storedError) : Oo(e);
			}
			n$1(ja, "WritableStreamDefaultWriterCloseWithErrorPropagation");
			function La(e, t) {
				e._closedPromiseState === "pending" ? an(e, t) : Qa(e, t);
			}
			n$1(La, "WritableStreamDefaultWriterEnsureClosedPromiseRejected");
			function zo(e, t) {
				e._readyPromiseState === "pending" ? No(e, t) : Ga(e, t);
			}
			n$1(zo, "WritableStreamDefaultWriterEnsureReadyPromiseRejected");
			function $a(e) {
				const t = e._ownerWritableStream, r = t._state;
				return r === "errored" || r === "erroring" ? null : r === "closed" ? 0 : $o(t._writableStreamController);
			}
			n$1($a, "WritableStreamDefaultWriterGetDesiredSize");
			function Io(e) {
				const t = e._ownerWritableStream, r = /* @__PURE__ */ new TypeError("Writer was released and can no longer be used to monitor the stream's closedness");
				zo(e, r), La(e, r), t._writer = void 0, e._ownerWritableStream = void 0;
			}
			n$1(Io, "WritableStreamDefaultWriterRelease");
			function Fo(e, t) {
				const r = e._ownerWritableStream, s = r._writableStreamController, u = Ua(s, t);
				if (r !== e._ownerWritableStream) return b(Pt("write to"));
				const c = r._state;
				if (c === "errored") return b(r._storedError);
				if (he(r) || c === "closed") return b(/* @__PURE__ */ new TypeError("The stream is closing or closed and cannot be written to"));
				if (c === "erroring") return b(r._storedError);
				const d = Aa(r);
				return xa(s, t, u), d;
			}
			n$1(Fo, "WritableStreamDefaultWriterWrite");
			const jo = {}, Tn = class Tn {
				constructor() {
					throw new TypeError("Illegal constructor");
				}
				get abortReason() {
					if (!rn(this)) throw on("abortReason");
					return this._abortReason;
				}
				get signal() {
					if (!rn(this)) throw on("signal");
					if (this._abortController === void 0) throw new TypeError("WritableStreamDefaultController.prototype.signal is not supported");
					return this._abortController.signal;
				}
				error(t = void 0) {
					if (!rn(this)) throw on("error");
					this._controlledWritableStream._state === "writable" && Do(this, t);
				}
				[jt](t) {
					const r = this._abortAlgorithm(t);
					return Xt(this), r;
				}
				[Qn]() {
					Be(this);
				}
			};
			n$1(Tn, "WritableStreamDefaultController");
			let ke = Tn;
			Object.defineProperties(ke.prototype, {
				abortReason: { enumerable: true },
				signal: { enumerable: true },
				error: { enumerable: true }
			}), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(ke.prototype, Symbol.toStringTag, {
				value: "WritableStreamDefaultController",
				configurable: true
			});
			function rn(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledWritableStream") ? false : e instanceof ke;
			}
			n$1(rn, "IsWritableStreamDefaultController");
			function Lo(e, t, r, s, u, c, d, m) {
				t._controlledWritableStream = e, e._writableStreamController = t, t._queue = void 0, t._queueTotalSize = void 0, Be(t), t._abortReason = void 0, t._abortController = va(), t._started = false, t._strategySizeAlgorithm = m, t._strategyHWM = d, t._writeAlgorithm = s, t._closeAlgorithm = u, t._abortAlgorithm = c;
				tn(e, nn(t));
				g(T(r()), () => (t._started = true, er(t), null), (P) => (t._started = true, Jr(e, P), null));
			}
			n$1(Lo, "SetUpWritableStreamDefaultController");
			function Da(e, t, r, s) {
				const u = Object.create(ke.prototype);
				let c, d, m, R;
				t.start !== void 0 ? c = n$1(() => t.start(u), "startAlgorithm") : c = n$1(() => {}, "startAlgorithm"), t.write !== void 0 ? d = n$1((y) => t.write(y, u), "writeAlgorithm") : d = n$1(() => T(void 0), "writeAlgorithm"), t.close !== void 0 ? m = n$1(() => t.close(), "closeAlgorithm") : m = n$1(() => T(void 0), "closeAlgorithm"), t.abort !== void 0 ? R = n$1((y) => t.abort(y), "abortAlgorithm") : R = n$1(() => T(void 0), "abortAlgorithm"), Lo(e, u, c, d, m, R, r, s);
			}
			n$1(Da, "SetUpWritableStreamDefaultControllerFromUnderlyingSink");
			function Xt(e) {
				e._writeAlgorithm = void 0, e._closeAlgorithm = void 0, e._abortAlgorithm = void 0, e._strategySizeAlgorithm = void 0;
			}
			n$1(Xt, "WritableStreamDefaultControllerClearAlgorithms");
			function Ma(e) {
				Nr(e, jo, 0), er(e);
			}
			n$1(Ma, "WritableStreamDefaultControllerClose");
			function Ua(e, t) {
				try {
					return e._strategySizeAlgorithm(t);
				} catch (r) {
					return Ct(e, r), 1;
				}
			}
			n$1(Ua, "WritableStreamDefaultControllerGetChunkSize");
			function $o(e) {
				return e._strategyHWM - e._queueTotalSize;
			}
			n$1($o, "WritableStreamDefaultControllerGetDesiredSize");
			function xa(e, t, r) {
				try {
					Nr(e, t, r);
				} catch (u) {
					Ct(e, u);
					return;
				}
				const s = e._controlledWritableStream;
				if (!he(s) && s._state === "writable") tn(s, nn(e));
				er(e);
			}
			n$1(xa, "WritableStreamDefaultControllerWrite");
			function er(e) {
				const t = e._controlledWritableStream;
				if (!e._started || t._inFlightWriteRequest !== void 0) return;
				if (t._state === "erroring") {
					en(t);
					return;
				}
				if (e._queue.length === 0) return;
				const s = na(e);
				s === jo ? Na(e) : Ha(e, s);
			}
			n$1(er, "WritableStreamDefaultControllerAdvanceQueueIfNeeded");
			function Ct(e, t) {
				e._controlledWritableStream._state === "writable" && Do(e, t);
			}
			n$1(Ct, "WritableStreamDefaultControllerErrorIfNeeded");
			function Na(e) {
				const t = e._controlledWritableStream;
				za(t), xr(e);
				const r = e._closeAlgorithm();
				Xt(e), g(r, () => (Wa(t), null), (s) => (qa(t, s), null));
			}
			n$1(Na, "WritableStreamDefaultControllerProcessClose");
			function Ha(e, t) {
				const r = e._controlledWritableStream;
				Ia(r);
				g(e._writeAlgorithm(t), () => {
					Ba(r);
					const u = r._state;
					if (xr(e), !he(r) && u === "writable") {
						const c = nn(e);
						tn(r, c);
					}
					return er(e), null;
				}, (u) => (r._state === "writable" && Xt(e), ka(r, u), null));
			}
			n$1(Ha, "WritableStreamDefaultControllerProcessWrite");
			function nn(e) {
				return $o(e) <= 0;
			}
			n$1(nn, "WritableStreamDefaultControllerGetBackpressure");
			function Do(e, t) {
				const r = e._controlledWritableStream;
				Xt(e), Xr(r, t);
			}
			n$1(Do, "WritableStreamDefaultControllerError");
			function tr(e) {
				return /* @__PURE__ */ new TypeError(`WritableStream.prototype.${e} can only be used on a WritableStream`);
			}
			n$1(tr, "streamBrandCheckException$2");
			function on(e) {
				return /* @__PURE__ */ new TypeError(`WritableStreamDefaultController.prototype.${e} can only be used on a WritableStreamDefaultController`);
			}
			n$1(on, "defaultControllerBrandCheckException$2");
			function $e(e) {
				return /* @__PURE__ */ new TypeError(`WritableStreamDefaultWriter.prototype.${e} can only be used on a WritableStreamDefaultWriter`);
			}
			n$1($e, "defaultWriterBrandCheckException");
			function Pt(e) {
				return /* @__PURE__ */ new TypeError("Cannot " + e + " a stream using a released writer");
			}
			n$1(Pt, "defaultWriterLockException");
			function rr(e) {
				e._closedPromise = A((t, r) => {
					e._closedPromise_resolve = t, e._closedPromise_reject = r, e._closedPromiseState = "pending";
				});
			}
			n$1(rr, "defaultWriterClosedPromiseInitialize");
			function Mo(e, t) {
				rr(e), an(e, t);
			}
			n$1(Mo, "defaultWriterClosedPromiseInitializeAsRejected");
			function Va(e) {
				rr(e), Uo(e);
			}
			n$1(Va, "defaultWriterClosedPromiseInitializeAsResolved");
			function an(e, t) {
				e._closedPromise_reject !== void 0 && (Q(e._closedPromise), e._closedPromise_reject(t), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0, e._closedPromiseState = "rejected");
			}
			n$1(an, "defaultWriterClosedPromiseReject");
			function Qa(e, t) {
				Mo(e, t);
			}
			n$1(Qa, "defaultWriterClosedPromiseResetToRejected");
			function Uo(e) {
				e._closedPromise_resolve !== void 0 && (e._closedPromise_resolve(void 0), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0, e._closedPromiseState = "resolved");
			}
			n$1(Uo, "defaultWriterClosedPromiseResolve");
			function nr(e) {
				e._readyPromise = A((t, r) => {
					e._readyPromise_resolve = t, e._readyPromise_reject = r;
				}), e._readyPromiseState = "pending";
			}
			n$1(nr, "defaultWriterReadyPromiseInitialize");
			function sn(e, t) {
				nr(e), No(e, t);
			}
			n$1(sn, "defaultWriterReadyPromiseInitializeAsRejected");
			function xo(e) {
				nr(e), ln(e);
			}
			n$1(xo, "defaultWriterReadyPromiseInitializeAsResolved");
			function No(e, t) {
				e._readyPromise_reject !== void 0 && (Q(e._readyPromise), e._readyPromise_reject(t), e._readyPromise_resolve = void 0, e._readyPromise_reject = void 0, e._readyPromiseState = "rejected");
			}
			n$1(No, "defaultWriterReadyPromiseReject");
			function Ya(e) {
				nr(e);
			}
			n$1(Ya, "defaultWriterReadyPromiseReset");
			function Ga(e, t) {
				sn(e, t);
			}
			n$1(Ga, "defaultWriterReadyPromiseResetToRejected");
			function ln(e) {
				e._readyPromise_resolve !== void 0 && (e._readyPromise_resolve(void 0), e._readyPromise_resolve = void 0, e._readyPromise_reject = void 0, e._readyPromiseState = "fulfilled");
			}
			n$1(ln, "defaultWriterReadyPromiseResolve");
			function Za() {
				if (typeof globalThis < "u") return globalThis;
				if (typeof self < "u") return self;
				if (typeof n$2 < "u") return n$2;
			}
			n$1(Za, "getGlobals");
			const un = Za();
			function Ka(e) {
				if (!(typeof e == "function" || typeof e == "object") || e.name !== "DOMException") return false;
				try {
					return new e(), !0;
				} catch {
					return false;
				}
			}
			n$1(Ka, "isDOMExceptionConstructor");
			function Ja() {
				const e = un?.DOMException;
				return Ka(e) ? e : void 0;
			}
			n$1(Ja, "getFromGlobal");
			function Xa() {
				const e = n$1(function(r, s) {
					this.message = r || "", this.name = s || "Error", Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
				}, "DOMException");
				return h(e, "DOMException"), e.prototype = Object.create(Error.prototype), Object.defineProperty(e.prototype, "constructor", {
					value: e,
					writable: true,
					configurable: true
				}), e;
			}
			n$1(Xa, "createPolyfill");
			const es = Ja() || Xa();
			function Ho(e, t, r, s, u, c) {
				const d = Qe(e), m = ko(t);
				e._disturbed = true;
				let R = false, y = T(void 0);
				return A((C, P) => {
					let B;
					if (c !== void 0) {
						if (B = n$1(() => {
							const _ = c.reason !== void 0 ? c.reason : new es("Aborted", "AbortError"), E = [];
							s || E.push(() => t._state === "writable" ? Kt(t, _) : T(void 0)), u || E.push(() => e._state === "readable" ? ie(e, _) : T(void 0)), N(() => Promise.all(E.map((k) => k())), true, _);
						}, "abortAlgorithm"), c.aborted) {
							B();
							return;
						}
						c.addEventListener("abort", B);
					}
					function ae() {
						return A((_, E) => {
							function k(Y) {
								Y ? _() : q(nt(), k, E);
							}
							n$1(k, "next"), k(false);
						});
					}
					n$1(ae, "pipeLoop");
					function nt() {
						return R ? T(true) : q(m._readyPromise, () => A((_, E) => {
							_t(d, {
								_chunkSteps: n$1((k) => {
									y = q(Fo(m, k), void 0, f), _(false);
								}, "_chunkSteps"),
								_closeSteps: n$1(() => _(true), "_closeSteps"),
								_errorSteps: E
							});
						}));
					}
					if (n$1(nt, "pipeStep"), Te(e, d._closedPromise, (_) => (s ? J(true, _) : N(() => Kt(t, _), true, _), null)), Te(t, m._closedPromise, (_) => (u ? J(true, _) : N(() => ie(e, _), true, _), null)), x(e, d._closedPromise, () => (r ? J() : N(() => ja(m)), null)), he(t) || t._state === "closed") {
						const _ = /* @__PURE__ */ new TypeError("the destination writable stream closed before all data could be piped to it");
						u ? J(true, _) : N(() => ie(e, _), true, _);
					}
					Q(ae());
					function Oe() {
						const _ = y;
						return q(y, () => _ !== y ? Oe() : void 0);
					}
					n$1(Oe, "waitForWritesToFinish");
					function Te(_, E, k) {
						_._state === "errored" ? k(_._storedError) : I(E, k);
					}
					n$1(Te, "isOrBecomesErrored");
					function x(_, E, k) {
						_._state === "closed" ? k() : V(E, k);
					}
					n$1(x, "isOrBecomesClosed");
					function N(_, E, k) {
						if (R) return;
						R = true, t._state === "writable" && !he(t) ? V(Oe(), Y) : Y();
						function Y() {
							return g(_(), () => Ce(E, k), (ot) => Ce(true, ot)), null;
						}
						n$1(Y, "doTheRest");
					}
					n$1(N, "shutdownWithAction");
					function J(_, E) {
						R || (R = true, t._state === "writable" && !he(t) ? V(Oe(), () => Ce(_, E)) : Ce(_, E));
					}
					n$1(J, "shutdown");
					function Ce(_, E) {
						return Io(m), _e(d), c !== void 0 && c.removeEventListener("abort", B), _ ? P(E) : C(void 0), null;
					}
					n$1(Ce, "finalize");
				});
			}
			n$1(Ho, "ReadableStreamPipeTo");
			const Cn = class Cn {
				constructor() {
					throw new TypeError("Illegal constructor");
				}
				get desiredSize() {
					if (!or(this)) throw ar("desiredSize");
					return fn(this);
				}
				close() {
					if (!or(this)) throw ar("close");
					if (!Je(this)) throw new TypeError("The stream is not in a state that permits close");
					De(this);
				}
				enqueue(t = void 0) {
					if (!or(this)) throw ar("enqueue");
					if (!Je(this)) throw new TypeError("The stream is not in a state that permits enqueue");
					return Ke(this, t);
				}
				error(t = void 0) {
					if (!or(this)) throw ar("error");
					oe(this, t);
				}
				[Ar](t) {
					Be(this);
					const r = this._cancelAlgorithm(t);
					return ir(this), r;
				}
				[Br](t) {
					const r = this._controlledReadableStream;
					if (this._queue.length > 0) {
						const s = xr(this);
						this._closeRequested && this._queue.length === 0 ? (ir(this), At(r)) : vt(this), t._chunkSteps(s);
					} else eo(r, t), vt(this);
				}
				[kr]() {}
			};
			n$1(Cn, "ReadableStreamDefaultController");
			let ne = Cn;
			Object.defineProperties(ne.prototype, {
				close: { enumerable: true },
				enqueue: { enumerable: true },
				error: { enumerable: true },
				desiredSize: { enumerable: true }
			}), h(ne.prototype.close, "close"), h(ne.prototype.enqueue, "enqueue"), h(ne.prototype.error, "error"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(ne.prototype, Symbol.toStringTag, {
				value: "ReadableStreamDefaultController",
				configurable: true
			});
			function or(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledReadableStream") ? false : e instanceof ne;
			}
			n$1(or, "IsReadableStreamDefaultController");
			function vt(e) {
				if (!Vo(e)) return;
				if (e._pulling) {
					e._pullAgain = true;
					return;
				}
				e._pulling = true;
				g(e._pullAlgorithm(), () => (e._pulling = false, e._pullAgain && (e._pullAgain = false, vt(e)), null), (s) => (oe(e, s), null));
			}
			n$1(vt, "ReadableStreamDefaultControllerCallPullIfNeeded");
			function Vo(e) {
				const t = e._controlledReadableStream;
				return !Je(e) || !e._started ? false : !!(qe(t) && $t(t) > 0 || fn(e) > 0);
			}
			n$1(Vo, "ReadableStreamDefaultControllerShouldCallPull");
			function ir(e) {
				e._pullAlgorithm = void 0, e._cancelAlgorithm = void 0, e._strategySizeAlgorithm = void 0;
			}
			n$1(ir, "ReadableStreamDefaultControllerClearAlgorithms");
			function De(e) {
				if (!Je(e)) return;
				const t = e._controlledReadableStream;
				e._closeRequested = true, e._queue.length === 0 && (ir(e), At(t));
			}
			n$1(De, "ReadableStreamDefaultControllerClose");
			function Ke(e, t) {
				if (!Je(e)) return;
				const r = e._controlledReadableStream;
				if (qe(r) && $t(r) > 0) Lr(r, t, false);
				else {
					let s;
					try {
						s = e._strategySizeAlgorithm(t);
					} catch (u) {
						throw oe(e, u), u;
					}
					try {
						Nr(e, t, s);
					} catch (u) {
						throw oe(e, u), u;
					}
				}
				vt(e);
			}
			n$1(Ke, "ReadableStreamDefaultControllerEnqueue");
			function oe(e, t) {
				const r = e._controlledReadableStream;
				r._state === "readable" && (Be(e), ir(e), Zo(r, t));
			}
			n$1(oe, "ReadableStreamDefaultControllerError");
			function fn(e) {
				const t = e._controlledReadableStream._state;
				return t === "errored" ? null : t === "closed" ? 0 : e._strategyHWM - e._queueTotalSize;
			}
			n$1(fn, "ReadableStreamDefaultControllerGetDesiredSize");
			function ts(e) {
				return !Vo(e);
			}
			n$1(ts, "ReadableStreamDefaultControllerHasBackpressure");
			function Je(e) {
				const t = e._controlledReadableStream._state;
				return !e._closeRequested && t === "readable";
			}
			n$1(Je, "ReadableStreamDefaultControllerCanCloseOrEnqueue");
			function Qo(e, t, r, s, u, c, d) {
				t._controlledReadableStream = e, t._queue = void 0, t._queueTotalSize = void 0, Be(t), t._started = false, t._closeRequested = false, t._pullAgain = false, t._pulling = false, t._strategySizeAlgorithm = d, t._strategyHWM = c, t._pullAlgorithm = s, t._cancelAlgorithm = u, e._readableStreamController = t;
				g(T(r()), () => (t._started = true, vt(t), null), (R) => (oe(t, R), null));
			}
			n$1(Qo, "SetUpReadableStreamDefaultController");
			function rs(e, t, r, s) {
				const u = Object.create(ne.prototype);
				let c, d, m;
				t.start !== void 0 ? c = n$1(() => t.start(u), "startAlgorithm") : c = n$1(() => {}, "startAlgorithm"), t.pull !== void 0 ? d = n$1(() => t.pull(u), "pullAlgorithm") : d = n$1(() => T(void 0), "pullAlgorithm"), t.cancel !== void 0 ? m = n$1((R) => t.cancel(R), "cancelAlgorithm") : m = n$1(() => T(void 0), "cancelAlgorithm"), Qo(e, u, c, d, m, r, s);
			}
			n$1(rs, "SetUpReadableStreamDefaultControllerFromUnderlyingSource");
			function ar(e) {
				return /* @__PURE__ */ new TypeError(`ReadableStreamDefaultController.prototype.${e} can only be used on a ReadableStreamDefaultController`);
			}
			n$1(ar, "defaultControllerBrandCheckException$1");
			function ns(e, t) {
				return Ie(e._readableStreamController) ? is(e) : os(e);
			}
			n$1(ns, "ReadableStreamTee");
			function os(e, t) {
				const r = Qe(e);
				let s = false, u = false, c = false, d = false, m, R, y, C, P;
				const B = A((x) => {
					P = x;
				});
				function ae() {
					return s ? (u = true, T(void 0)) : (s = true, _t(r, {
						_chunkSteps: n$1((N) => {
							ge(() => {
								u = false;
								const J = N, Ce = N;
								c || Ke(y._readableStreamController, J), d || Ke(C._readableStreamController, Ce), s = false, u && ae();
							});
						}, "_chunkSteps"),
						_closeSteps: n$1(() => {
							s = false, c || De(y._readableStreamController), d || De(C._readableStreamController), (!c || !d) && P(void 0);
						}, "_closeSteps"),
						_errorSteps: n$1(() => {
							s = false;
						}, "_errorSteps")
					}), T(void 0));
				}
				n$1(ae, "pullAlgorithm");
				function nt(x) {
					if (c = true, m = x, d) {
						const J = ie(e, St([m, R]));
						P(J);
					}
					return B;
				}
				n$1(nt, "cancel1Algorithm");
				function Oe(x) {
					if (d = true, R = x, c) {
						const J = ie(e, St([m, R]));
						P(J);
					}
					return B;
				}
				n$1(Oe, "cancel2Algorithm");
				function Te() {}
				return n$1(Te, "startAlgorithm"), y = Et(Te, ae, nt), C = Et(Te, ae, Oe), I(r._closedPromise, (x) => (oe(y._readableStreamController, x), oe(C._readableStreamController, x), (!c || !d) && P(void 0), null)), [y, C];
			}
			n$1(os, "ReadableStreamDefaultTee");
			function is(e) {
				let t = Qe(e), r = false, s = false, u = false, c = false, d = false, m, R, y, C, P;
				const B = A((_) => {
					P = _;
				});
				function ae(_) {
					I(_._closedPromise, (E) => (_ !== t || (K(y._readableStreamController, E), K(C._readableStreamController, E), (!c || !d) && P(void 0)), null));
				}
				n$1(ae, "forwardReaderError");
				function nt() {
					je(t) && (_e(t), t = Qe(e), ae(t)), _t(t, {
						_chunkSteps: n$1((E) => {
							ge(() => {
								s = false, u = false;
								const k = E;
								let Y = E;
								if (!c && !d) try {
									Y = fo(E);
								} catch (ot) {
									K(y._readableStreamController, ot), K(C._readableStreamController, ot), P(ie(e, ot));
									return;
								}
								c || Ht(y._readableStreamController, k), d || Ht(C._readableStreamController, Y), r = false, s ? Te() : u && x();
							});
						}, "_chunkSteps"),
						_closeSteps: n$1(() => {
							r = false, c || wt(y._readableStreamController), d || wt(C._readableStreamController), y._readableStreamController._pendingPullIntos.length > 0 && Vt(y._readableStreamController, 0), C._readableStreamController._pendingPullIntos.length > 0 && Vt(C._readableStreamController, 0), (!c || !d) && P(void 0);
						}, "_closeSteps"),
						_errorSteps: n$1(() => {
							r = false;
						}, "_errorSteps")
					});
				}
				n$1(nt, "pullWithDefaultReader");
				function Oe(_, E) {
					Ee(t) && (_e(t), t = Co(e), ae(t));
					const k = E ? C : y, Y = E ? y : C;
					Eo(t, _, 1, {
						_chunkSteps: n$1((it) => {
							ge(() => {
								s = false, u = false;
								const at = E ? d : c;
								if (E ? c : d) at || Qt(k._readableStreamController, it);
								else {
									let ui;
									try {
										ui = fo(it);
									} catch (kn) {
										K(k._readableStreamController, kn), K(Y._readableStreamController, kn), P(ie(e, kn));
										return;
									}
									at || Qt(k._readableStreamController, it), Ht(Y._readableStreamController, ui);
								}
								r = false, s ? Te() : u && x();
							});
						}, "_chunkSteps"),
						_closeSteps: n$1((it) => {
							r = false;
							const at = E ? d : c, cr = E ? c : d;
							at || wt(k._readableStreamController), cr || wt(Y._readableStreamController), it !== void 0 && (at || Qt(k._readableStreamController, it), !cr && Y._readableStreamController._pendingPullIntos.length > 0 && Vt(Y._readableStreamController, 0)), (!at || !cr) && P(void 0);
						}, "_closeSteps"),
						_errorSteps: n$1(() => {
							r = false;
						}, "_errorSteps")
					});
				}
				n$1(Oe, "pullWithBYOBReader");
				function Te() {
					if (r) return s = true, T(void 0);
					r = true;
					const _ = Gr(y._readableStreamController);
					return _ === null ? nt() : Oe(_._view, false), T(void 0);
				}
				n$1(Te, "pull1Algorithm");
				function x() {
					if (r) return u = true, T(void 0);
					r = true;
					const _ = Gr(C._readableStreamController);
					return _ === null ? nt() : Oe(_._view, true), T(void 0);
				}
				n$1(x, "pull2Algorithm");
				function N(_) {
					if (c = true, m = _, d) {
						const k = ie(e, St([m, R]));
						P(k);
					}
					return B;
				}
				n$1(N, "cancel1Algorithm");
				function J(_) {
					if (d = true, R = _, c) {
						const k = ie(e, St([m, R]));
						P(k);
					}
					return B;
				}
				n$1(J, "cancel2Algorithm");
				function Ce() {}
				return n$1(Ce, "startAlgorithm"), y = Go(Ce, Te, N), C = Go(Ce, x, J), ae(t), [y, C];
			}
			n$1(is, "ReadableByteStreamTee");
			function as(e) {
				return l(e) && typeof e.getReader < "u";
			}
			n$1(as, "isReadableStreamLike");
			function ss(e) {
				return as(e) ? us(e.getReader()) : ls(e);
			}
			n$1(ss, "ReadableStreamFrom");
			function ls(e) {
				let t;
				const r = uo(e, "async"), s = f;
				function u() {
					let d;
					try {
						d = Xi(r);
					} catch (R) {
						return b(R);
					}
					return F(T(d), (R) => {
						if (!l(R)) throw new TypeError("The promise returned by the iterator.next() method must fulfill with an object");
						if (ea(R)) De(t._readableStreamController);
						else {
							const C = ta(R);
							Ke(t._readableStreamController, C);
						}
					});
				}
				n$1(u, "pullAlgorithm");
				function c(d) {
					const m = r.iterator;
					let R;
					try {
						R = Ut(m, "return");
					} catch (P) {
						return b(P);
					}
					if (R === void 0) return T(void 0);
					let y;
					try {
						y = z(R, m, [d]);
					} catch (P) {
						return b(P);
					}
					return F(T(y), (P) => {
						if (!l(P)) throw new TypeError("The promise returned by the iterator.return() method must fulfill with an object");
					});
				}
				return n$1(c, "cancelAlgorithm"), t = Et(s, u, c, 0), t;
			}
			n$1(ls, "ReadableStreamFromIterable");
			function us(e) {
				let t;
				const r = f;
				function s() {
					let c;
					try {
						c = e.read();
					} catch (d) {
						return b(d);
					}
					return F(c, (d) => {
						if (!l(d)) throw new TypeError("The promise returned by the reader.read() method must fulfill with an object");
						if (d.done) De(t._readableStreamController);
						else {
							const m = d.value;
							Ke(t._readableStreamController, m);
						}
					});
				}
				n$1(s, "pullAlgorithm");
				function u(c) {
					try {
						return T(e.cancel(c));
					} catch (d) {
						return b(d);
					}
				}
				return n$1(u, "cancelAlgorithm"), t = Et(r, s, u, 0), t;
			}
			n$1(us, "ReadableStreamFromDefaultReader");
			function fs(e, t) {
				ue(e, t);
				const r = e, s = r?.autoAllocateChunkSize, u = r?.cancel, c = r?.pull, d = r?.start, m = r?.type;
				return {
					autoAllocateChunkSize: s === void 0 ? void 0 : Fr(s, `${t} has member 'autoAllocateChunkSize' that`),
					cancel: u === void 0 ? void 0 : cs(u, r, `${t} has member 'cancel' that`),
					pull: c === void 0 ? void 0 : ds(c, r, `${t} has member 'pull' that`),
					start: d === void 0 ? void 0 : hs(d, r, `${t} has member 'start' that`),
					type: m === void 0 ? void 0 : ps(m, `${t} has member 'type' that`)
				};
			}
			n$1(fs, "convertUnderlyingDefaultOrByteSource");
			function cs(e, t, r) {
				return Z(e, r), (s) => j(e, t, [s]);
			}
			n$1(cs, "convertUnderlyingSourceCancelCallback");
			function ds(e, t, r) {
				return Z(e, r), (s) => j(e, t, [s]);
			}
			n$1(ds, "convertUnderlyingSourcePullCallback");
			function hs(e, t, r) {
				return Z(e, r), (s) => z(e, t, [s]);
			}
			n$1(hs, "convertUnderlyingSourceStartCallback");
			function ps(e, t) {
				if (e = `${e}`, e !== "bytes") throw new TypeError(`${t} '${e}' is not a valid enumeration value for ReadableStreamType`);
				return e;
			}
			n$1(ps, "convertReadableStreamType");
			function bs(e, t) {
				return ue(e, t), { preventCancel: !!e?.preventCancel };
			}
			n$1(bs, "convertIteratorOptions");
			function Yo(e, t) {
				ue(e, t);
				const r = e?.preventAbort, s = e?.preventCancel, u = e?.preventClose, c = e?.signal;
				return c !== void 0 && ms(c, `${t} has member 'signal' that`), {
					preventAbort: !!r,
					preventCancel: !!s,
					preventClose: !!u,
					signal: c
				};
			}
			n$1(Yo, "convertPipeOptions");
			function ms(e, t) {
				if (!Ca(e)) throw new TypeError(`${t} is not an AbortSignal.`);
			}
			n$1(ms, "assertAbortSignal");
			function ys(e, t) {
				ue(e, t);
				const r = e?.readable;
				zr(r, "readable", "ReadableWritablePair"), jr(r, `${t} has member 'readable' that`);
				const s = e?.writable;
				return zr(s, "writable", "ReadableWritablePair"), Bo(s, `${t} has member 'writable' that`), {
					readable: r,
					writable: s
				};
			}
			n$1(ys, "convertReadableWritablePair");
			const Pn = class Pn {
				constructor(t = {}, r = {}) {
					t === void 0 ? t = null : Jn(t, "First parameter");
					const s = Zt(r, "Second parameter"), u = fs(t, "First parameter");
					if (cn(this), u.type === "bytes") {
						if (s.size !== void 0) throw new RangeError("The strategy for a byte stream cannot have a size function");
						const c = Tt(s, 0);
						ca(this, u, c);
					} else {
						const c = Gt(s), d = Tt(s, 1);
						rs(this, u, d, c);
					}
				}
				get locked() {
					if (!We(this)) throw Me("locked");
					return qe(this);
				}
				cancel(t = void 0) {
					return We(this) ? qe(this) ? b(/* @__PURE__ */ new TypeError("Cannot cancel a stream that already has a reader")) : ie(this, t) : b(Me("cancel"));
				}
				getReader(t = void 0) {
					if (!We(this)) throw Me("getReader");
					return ha(t, "First parameter").mode === void 0 ? Qe(this) : Co(this);
				}
				pipeThrough(t, r = {}) {
					if (!We(this)) throw Me("pipeThrough");
					Se(t, 1, "pipeThrough");
					const s = ys(t, "First parameter"), u = Yo(r, "Second parameter");
					if (qe(this)) throw new TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked ReadableStream");
					if (Ze(s.writable)) throw new TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked WritableStream");
					return Q(Ho(this, s.writable, u.preventClose, u.preventAbort, u.preventCancel, u.signal)), s.readable;
				}
				pipeTo(t, r = {}) {
					if (!We(this)) return b(Me("pipeTo"));
					if (t === void 0) return b("Parameter 1 is required in 'pipeTo'.");
					if (!Ge(t)) return b(/* @__PURE__ */ new TypeError("ReadableStream.prototype.pipeTo's first argument must be a WritableStream"));
					let s;
					try {
						s = Yo(r, "Second parameter");
					} catch (u) {
						return b(u);
					}
					return qe(this) ? b(/* @__PURE__ */ new TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked ReadableStream")) : Ze(t) ? b(/* @__PURE__ */ new TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked WritableStream")) : Ho(this, t, s.preventClose, s.preventAbort, s.preventCancel, s.signal);
				}
				tee() {
					if (!We(this)) throw Me("tee");
					return St(ns(this));
				}
				values(t = void 0) {
					if (!We(this)) throw Me("values");
					const r = bs(t, "First parameter");
					return Ki(this, r.preventCancel);
				}
				[Ur](t) {
					return this.values(t);
				}
				static from(t) {
					return ss(t);
				}
			};
			n$1(Pn, "ReadableStream");
			let L = Pn;
			Object.defineProperties(L, { from: { enumerable: true } }), Object.defineProperties(L.prototype, {
				cancel: { enumerable: true },
				getReader: { enumerable: true },
				pipeThrough: { enumerable: true },
				pipeTo: { enumerable: true },
				tee: { enumerable: true },
				values: { enumerable: true },
				locked: { enumerable: true }
			}), h(L.from, "from"), h(L.prototype.cancel, "cancel"), h(L.prototype.getReader, "getReader"), h(L.prototype.pipeThrough, "pipeThrough"), h(L.prototype.pipeTo, "pipeTo"), h(L.prototype.tee, "tee"), h(L.prototype.values, "values"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(L.prototype, Symbol.toStringTag, {
				value: "ReadableStream",
				configurable: true
			}), Object.defineProperty(L.prototype, Ur, {
				value: L.prototype.values,
				writable: true,
				configurable: true
			});
			function Et(e, t, r, s = 1, u = () => 1) {
				const c = Object.create(L.prototype);
				cn(c);
				return Qo(c, Object.create(ne.prototype), e, t, r, s, u), c;
			}
			n$1(Et, "CreateReadableStream");
			function Go(e, t, r) {
				const s = Object.create(L.prototype);
				cn(s);
				return To(s, Object.create(te.prototype), e, t, r, 0, void 0), s;
			}
			n$1(Go, "CreateReadableByteStream");
			function cn(e) {
				e._state = "readable", e._reader = void 0, e._storedError = void 0, e._disturbed = false;
			}
			n$1(cn, "InitializeReadableStream");
			function We(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_readableStreamController") ? false : e instanceof L;
			}
			n$1(We, "IsReadableStream");
			function qe(e) {
				return e._reader !== void 0;
			}
			n$1(qe, "IsReadableStreamLocked");
			function ie(e, t) {
				if (e._disturbed = true, e._state === "closed") return T(void 0);
				if (e._state === "errored") return b(e._storedError);
				At(e);
				const r = e._reader;
				if (r !== void 0 && je(r)) {
					const u = r._readIntoRequests;
					r._readIntoRequests = new D(), u.forEach((c) => {
						c._closeSteps(void 0);
					});
				}
				return F(e._readableStreamController[Ar](t), f);
			}
			n$1(ie, "ReadableStreamCancel");
			function At(e) {
				e._state = "closed";
				const t = e._reader;
				if (t !== void 0 && (Zn(t), Ee(t))) {
					const r = t._readRequests;
					t._readRequests = new D(), r.forEach((s) => {
						s._closeSteps();
					});
				}
			}
			n$1(At, "ReadableStreamClose");
			function Zo(e, t) {
				e._state = "errored", e._storedError = t;
				const r = e._reader;
				r !== void 0 && (Or(r, t), Ee(r) ? ro(r, t) : Ao(r, t));
			}
			n$1(Zo, "ReadableStreamError");
			function Me(e) {
				return /* @__PURE__ */ new TypeError(`ReadableStream.prototype.${e} can only be used on a ReadableStream`);
			}
			n$1(Me, "streamBrandCheckException$1");
			function Ko(e, t) {
				ue(e, t);
				const r = e?.highWaterMark;
				return zr(r, "highWaterMark", "QueuingStrategyInit"), { highWaterMark: Ir(r) };
			}
			n$1(Ko, "convertQueuingStrategyInit");
			const Jo = n$1((e) => e.byteLength, "byteLengthSizeFunction");
			h(Jo, "size");
			const vn = class vn {
				constructor(t) {
					Se(t, 1, "ByteLengthQueuingStrategy"), t = Ko(t, "First parameter"), this._byteLengthQueuingStrategyHighWaterMark = t.highWaterMark;
				}
				get highWaterMark() {
					if (!ei(this)) throw Xo("highWaterMark");
					return this._byteLengthQueuingStrategyHighWaterMark;
				}
				get size() {
					if (!ei(this)) throw Xo("size");
					return Jo;
				}
			};
			n$1(vn, "ByteLengthQueuingStrategy");
			let Xe = vn;
			Object.defineProperties(Xe.prototype, {
				highWaterMark: { enumerable: true },
				size: { enumerable: true }
			}), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(Xe.prototype, Symbol.toStringTag, {
				value: "ByteLengthQueuingStrategy",
				configurable: true
			});
			function Xo(e) {
				return /* @__PURE__ */ new TypeError(`ByteLengthQueuingStrategy.prototype.${e} can only be used on a ByteLengthQueuingStrategy`);
			}
			n$1(Xo, "byteLengthBrandCheckException");
			function ei(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_byteLengthQueuingStrategyHighWaterMark") ? false : e instanceof Xe;
			}
			n$1(ei, "IsByteLengthQueuingStrategy");
			const ti = n$1(() => 1, "countSizeFunction");
			h(ti, "size");
			const En = class En {
				constructor(t) {
					Se(t, 1, "CountQueuingStrategy"), t = Ko(t, "First parameter"), this._countQueuingStrategyHighWaterMark = t.highWaterMark;
				}
				get highWaterMark() {
					if (!ni(this)) throw ri("highWaterMark");
					return this._countQueuingStrategyHighWaterMark;
				}
				get size() {
					if (!ni(this)) throw ri("size");
					return ti;
				}
			};
			n$1(En, "CountQueuingStrategy");
			let et = En;
			Object.defineProperties(et.prototype, {
				highWaterMark: { enumerable: true },
				size: { enumerable: true }
			}), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(et.prototype, Symbol.toStringTag, {
				value: "CountQueuingStrategy",
				configurable: true
			});
			function ri(e) {
				return /* @__PURE__ */ new TypeError(`CountQueuingStrategy.prototype.${e} can only be used on a CountQueuingStrategy`);
			}
			n$1(ri, "countBrandCheckException");
			function ni(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_countQueuingStrategyHighWaterMark") ? false : e instanceof et;
			}
			n$1(ni, "IsCountQueuingStrategy");
			function gs(e, t) {
				ue(e, t);
				const r = e?.cancel, s = e?.flush, u = e?.readableType, c = e?.start, d = e?.transform, m = e?.writableType;
				return {
					cancel: r === void 0 ? void 0 : Rs(r, e, `${t} has member 'cancel' that`),
					flush: s === void 0 ? void 0 : _s(s, e, `${t} has member 'flush' that`),
					readableType: u,
					start: c === void 0 ? void 0 : Ss(c, e, `${t} has member 'start' that`),
					transform: d === void 0 ? void 0 : ws(d, e, `${t} has member 'transform' that`),
					writableType: m
				};
			}
			n$1(gs, "convertTransformer");
			function _s(e, t, r) {
				return Z(e, r), (s) => j(e, t, [s]);
			}
			n$1(_s, "convertTransformerFlushCallback");
			function Ss(e, t, r) {
				return Z(e, r), (s) => z(e, t, [s]);
			}
			n$1(Ss, "convertTransformerStartCallback");
			function ws(e, t, r) {
				return Z(e, r), (s, u) => j(e, t, [s, u]);
			}
			n$1(ws, "convertTransformerTransformCallback");
			function Rs(e, t, r) {
				return Z(e, r), (s) => j(e, t, [s]);
			}
			n$1(Rs, "convertTransformerCancelCallback");
			const An = class An {
				constructor(t = {}, r = {}, s = {}) {
					t === void 0 && (t = null);
					const u = Zt(r, "Second parameter"), c = Zt(s, "Third parameter"), d = gs(t, "First parameter");
					if (d.readableType !== void 0) throw new RangeError("Invalid readableType specified");
					if (d.writableType !== void 0) throw new RangeError("Invalid writableType specified");
					const m = Tt(c, 0), R = Gt(c), y = Tt(u, 1), C = Gt(u);
					let P;
					const B = A((ae) => {
						P = ae;
					});
					Ts(this, B, y, C, m, R), Ps(this, d), d.start !== void 0 ? P(d.start(this._transformStreamController)) : P(void 0);
				}
				get readable() {
					if (!oi(this)) throw li("readable");
					return this._readable;
				}
				get writable() {
					if (!oi(this)) throw li("writable");
					return this._writable;
				}
			};
			n$1(An, "TransformStream");
			let tt = An;
			Object.defineProperties(tt.prototype, {
				readable: { enumerable: true },
				writable: { enumerable: true }
			}), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(tt.prototype, Symbol.toStringTag, {
				value: "TransformStream",
				configurable: true
			});
			function Ts(e, t, r, s, u, c) {
				function d() {
					return t;
				}
				n$1(d, "startAlgorithm");
				function m(B) {
					return As(e, B);
				}
				n$1(m, "writeAlgorithm");
				function R(B) {
					return Bs(e, B);
				}
				n$1(R, "abortAlgorithm");
				function y() {
					return ks(e);
				}
				n$1(y, "closeAlgorithm"), e._writable = Ea(d, m, y, R, r, s);
				function C() {
					return Ws(e);
				}
				n$1(C, "pullAlgorithm");
				function P(B) {
					return qs(e, B);
				}
				n$1(P, "cancelAlgorithm"), e._readable = Et(d, C, P, u, c), e._backpressure = void 0, e._backpressureChangePromise = void 0, e._backpressureChangePromise_resolve = void 0, sr(e, true), e._transformStreamController = void 0;
			}
			n$1(Ts, "InitializeTransformStream");
			function oi(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_transformStreamController") ? false : e instanceof tt;
			}
			n$1(oi, "IsTransformStream");
			function ii(e, t) {
				oe(e._readable._readableStreamController, t), dn(e, t);
			}
			n$1(ii, "TransformStreamError");
			function dn(e, t) {
				ur(e._transformStreamController), Ct(e._writable._writableStreamController, t), hn(e);
			}
			n$1(dn, "TransformStreamErrorWritableAndUnblockWrite");
			function hn(e) {
				e._backpressure && sr(e, false);
			}
			n$1(hn, "TransformStreamUnblockWrite");
			function sr(e, t) {
				e._backpressureChangePromise !== void 0 && e._backpressureChangePromise_resolve(), e._backpressureChangePromise = A((r) => {
					e._backpressureChangePromise_resolve = r;
				}), e._backpressure = t;
			}
			n$1(sr, "TransformStreamSetBackpressure");
			const Bn = class Bn {
				constructor() {
					throw new TypeError("Illegal constructor");
				}
				get desiredSize() {
					if (!lr(this)) throw fr("desiredSize");
					return fn(this._controlledTransformStream._readable._readableStreamController);
				}
				enqueue(t = void 0) {
					if (!lr(this)) throw fr("enqueue");
					ai(this, t);
				}
				error(t = void 0) {
					if (!lr(this)) throw fr("error");
					vs(this, t);
				}
				terminate() {
					if (!lr(this)) throw fr("terminate");
					Es(this);
				}
			};
			n$1(Bn, "TransformStreamDefaultController");
			let pe = Bn;
			Object.defineProperties(pe.prototype, {
				enqueue: { enumerable: true },
				error: { enumerable: true },
				terminate: { enumerable: true },
				desiredSize: { enumerable: true }
			}), h(pe.prototype.enqueue, "enqueue"), h(pe.prototype.error, "error"), h(pe.prototype.terminate, "terminate"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(pe.prototype, Symbol.toStringTag, {
				value: "TransformStreamDefaultController",
				configurable: true
			});
			function lr(e) {
				return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledTransformStream") ? false : e instanceof pe;
			}
			n$1(lr, "IsTransformStreamDefaultController");
			function Cs(e, t, r, s, u) {
				t._controlledTransformStream = e, e._transformStreamController = t, t._transformAlgorithm = r, t._flushAlgorithm = s, t._cancelAlgorithm = u, t._finishPromise = void 0, t._finishPromise_resolve = void 0, t._finishPromise_reject = void 0;
			}
			n$1(Cs, "SetUpTransformStreamDefaultController");
			function Ps(e, t) {
				const r = Object.create(pe.prototype);
				let s, u, c;
				t.transform !== void 0 ? s = n$1((d) => t.transform(d, r), "transformAlgorithm") : s = n$1((d) => {
					try {
						return ai(r, d), T(void 0);
					} catch (m) {
						return b(m);
					}
				}, "transformAlgorithm"), t.flush !== void 0 ? u = n$1(() => t.flush(r), "flushAlgorithm") : u = n$1(() => T(void 0), "flushAlgorithm"), t.cancel !== void 0 ? c = n$1((d) => t.cancel(d), "cancelAlgorithm") : c = n$1(() => T(void 0), "cancelAlgorithm"), Cs(e, r, s, u, c);
			}
			n$1(Ps, "SetUpTransformStreamDefaultControllerFromTransformer");
			function ur(e) {
				e._transformAlgorithm = void 0, e._flushAlgorithm = void 0, e._cancelAlgorithm = void 0;
			}
			n$1(ur, "TransformStreamDefaultControllerClearAlgorithms");
			function ai(e, t) {
				const r = e._controlledTransformStream, s = r._readable._readableStreamController;
				if (!Je(s)) throw new TypeError("Readable side is not in a state that permits enqueue");
				try {
					Ke(s, t);
				} catch (c) {
					throw dn(r, c), r._readable._storedError;
				}
				ts(s) !== r._backpressure && sr(r, true);
			}
			n$1(ai, "TransformStreamDefaultControllerEnqueue");
			function vs(e, t) {
				ii(e._controlledTransformStream, t);
			}
			n$1(vs, "TransformStreamDefaultControllerError");
			function si(e, t) {
				return F(e._transformAlgorithm(t), void 0, (s) => {
					throw ii(e._controlledTransformStream, s), s;
				});
			}
			n$1(si, "TransformStreamDefaultControllerPerformTransform");
			function Es(e) {
				const t = e._controlledTransformStream;
				De(t._readable._readableStreamController);
				dn(t, /* @__PURE__ */ new TypeError("TransformStream terminated"));
			}
			n$1(Es, "TransformStreamDefaultControllerTerminate");
			function As(e, t) {
				const r = e._transformStreamController;
				if (e._backpressure) return F(e._backpressureChangePromise, () => {
					const u = e._writable;
					if (u._state === "erroring") throw u._storedError;
					return si(r, t);
				});
				return si(r, t);
			}
			n$1(As, "TransformStreamDefaultSinkWriteAlgorithm");
			function Bs(e, t) {
				const r = e._transformStreamController;
				if (r._finishPromise !== void 0) return r._finishPromise;
				const s = e._readable;
				r._finishPromise = A((c, d) => {
					r._finishPromise_resolve = c, r._finishPromise_reject = d;
				});
				const u = r._cancelAlgorithm(t);
				return ur(r), g(u, () => (s._state === "errored" ? rt(r, s._storedError) : (oe(s._readableStreamController, t), pn(r)), null), (c) => (oe(s._readableStreamController, c), rt(r, c), null)), r._finishPromise;
			}
			n$1(Bs, "TransformStreamDefaultSinkAbortAlgorithm");
			function ks(e) {
				const t = e._transformStreamController;
				if (t._finishPromise !== void 0) return t._finishPromise;
				const r = e._readable;
				t._finishPromise = A((u, c) => {
					t._finishPromise_resolve = u, t._finishPromise_reject = c;
				});
				const s = t._flushAlgorithm();
				return ur(t), g(s, () => (r._state === "errored" ? rt(t, r._storedError) : (De(r._readableStreamController), pn(t)), null), (u) => (oe(r._readableStreamController, u), rt(t, u), null)), t._finishPromise;
			}
			n$1(ks, "TransformStreamDefaultSinkCloseAlgorithm");
			function Ws(e) {
				return sr(e, false), e._backpressureChangePromise;
			}
			n$1(Ws, "TransformStreamDefaultSourcePullAlgorithm");
			function qs(e, t) {
				const r = e._transformStreamController;
				if (r._finishPromise !== void 0) return r._finishPromise;
				const s = e._writable;
				r._finishPromise = A((c, d) => {
					r._finishPromise_resolve = c, r._finishPromise_reject = d;
				});
				const u = r._cancelAlgorithm(t);
				return ur(r), g(u, () => (s._state === "errored" ? rt(r, s._storedError) : (Ct(s._writableStreamController, t), hn(e), pn(r)), null), (c) => (Ct(s._writableStreamController, c), hn(e), rt(r, c), null)), r._finishPromise;
			}
			n$1(qs, "TransformStreamDefaultSourceCancelAlgorithm");
			function fr(e) {
				return /* @__PURE__ */ new TypeError(`TransformStreamDefaultController.prototype.${e} can only be used on a TransformStreamDefaultController`);
			}
			n$1(fr, "defaultControllerBrandCheckException");
			function pn(e) {
				e._finishPromise_resolve !== void 0 && (e._finishPromise_resolve(), e._finishPromise_resolve = void 0, e._finishPromise_reject = void 0);
			}
			n$1(pn, "defaultControllerFinishPromiseResolve");
			function rt(e, t) {
				e._finishPromise_reject !== void 0 && (Q(e._finishPromise), e._finishPromise_reject(t), e._finishPromise_resolve = void 0, e._finishPromise_reject = void 0);
			}
			n$1(rt, "defaultControllerFinishPromiseReject");
			function li(e) {
				return /* @__PURE__ */ new TypeError(`TransformStream.prototype.${e} can only be used on a TransformStream`);
			}
			n$1(li, "streamBrandCheckException"), a.ByteLengthQueuingStrategy = Xe, a.CountQueuingStrategy = et, a.ReadableByteStreamController = te, a.ReadableStream = L, a.ReadableStreamBYOBReader = ce, a.ReadableStreamBYOBRequest = Re, a.ReadableStreamDefaultController = ne, a.ReadableStreamDefaultReader = fe, a.TransformStream = tt, a.TransformStreamDefaultController = pe, a.WritableStream = de, a.WritableStreamDefaultController = ke, a.WritableStreamDefaultWriter = re;
		});
	}(kt, kt.exports)), kt.exports;
}
n$1(Ns, "requirePonyfill_es2018");
var mi;
function Hs() {
	if (mi) return pi;
	mi = 1;
	const i = 65536;
	if (!globalThis.ReadableStream) try {
		const o = __require("node:process"), { emitWarning: a } = o;
		try {
			o.emitWarning = () => {}, Object.assign(globalThis, __require("node:stream/web")), o.emitWarning = a;
		} catch (f) {
			throw o.emitWarning = a, f;
		}
	} catch {
		Object.assign(globalThis, Ns());
	}
	try {
		const { Blob: o } = __require("buffer");
		o && !o.prototype.stream && (o.prototype.stream = n$1(function(f) {
			let l = 0;
			const p = this;
			return new ReadableStream({
				type: "bytes",
				async pull(h) {
					const v = await p.slice(l, Math.min(p.size, l + i)).arrayBuffer();
					l += v.byteLength, h.enqueue(new Uint8Array(v)), l === p.size && h.close();
				}
			});
		}, "name"));
	} catch {}
	return pi;
}
n$1(Hs, "requireStreams"), Hs();
/*! fetch-blob. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */ var yi = 65536;
async function* Wn(i, o = true) {
	for (const a of i) if ("stream" in a) yield* a.stream();
	else if (ArrayBuffer.isView(a)) if (o) {
		let f = a.byteOffset;
		const l = a.byteOffset + a.byteLength;
		for (; f !== l;) {
			const p = Math.min(l - f, yi), h = a.buffer.slice(f, f + p);
			f += h.byteLength, yield new Uint8Array(h);
		}
	} else yield a;
	else {
		let f = 0, l = a;
		for (; f !== l.size;) {
			const h = await l.slice(f, Math.min(l.size, f + yi)).arrayBuffer();
			f += h.byteLength, yield new Uint8Array(h);
		}
	}
}
n$1(Wn, "toIterator");
var gi = (ze = class {
	constructor(o = [], a = {}) {
		be(this, ve, []);
		be(this, zt, "");
		be(this, bt, 0);
		be(this, Cr, "transparent");
		if (typeof o != "object" || o === null) throw new TypeError("Failed to construct 'Blob': The provided value cannot be converted to a sequence.");
		if (typeof o[Symbol.iterator] != "function") throw new TypeError("Failed to construct 'Blob': The object must have a callable @@iterator property.");
		if (typeof a != "object" && typeof a != "function") throw new TypeError("Failed to construct 'Blob': parameter 2 cannot convert to dictionary.");
		a === null && (a = {});
		const f = new TextEncoder();
		for (const p of o) {
			let h;
			ArrayBuffer.isView(p) ? h = new Uint8Array(p.buffer.slice(p.byteOffset, p.byteOffset + p.byteLength)) : p instanceof ArrayBuffer ? h = new Uint8Array(p.slice(0)) : p instanceof ze ? h = p : h = f.encode(`${p}`), X(this, bt, O(this, bt) + (ArrayBuffer.isView(h) ? h.byteLength : h.size)), O(this, ve).push(h);
		}
		X(this, Cr, `${a.endings === void 0 ? "transparent" : a.endings}`);
		const l = a.type === void 0 ? "" : String(a.type);
		X(this, zt, /^[\x20-\x7E]*$/.test(l) ? l : "");
	}
	get size() {
		return O(this, bt);
	}
	get type() {
		return O(this, zt);
	}
	async text() {
		const o = new TextDecoder();
		let a = "";
		for await (const f of Wn(O(this, ve), false)) a += o.decode(f, { stream: true });
		return a += o.decode(), a;
	}
	async arrayBuffer() {
		const o = new Uint8Array(this.size);
		let a = 0;
		for await (const f of Wn(O(this, ve), false)) o.set(f, a), a += f.length;
		return o.buffer;
	}
	stream() {
		const o = Wn(O(this, ve), true);
		return new globalThis.ReadableStream({
			type: "bytes",
			async pull(a) {
				const f = await o.next();
				f.done ? a.close() : a.enqueue(f.value);
			},
			async cancel() {
				await o.return();
			}
		});
	}
	slice(o = 0, a = this.size, f = "") {
		const { size: l } = this;
		let p = o < 0 ? Math.max(l + o, 0) : Math.min(o, l), h = a < 0 ? Math.max(l + a, 0) : Math.min(a, l);
		const S = Math.max(h - p, 0), v = O(this, ve), w = [];
		let A = 0;
		for (const b of v) {
			if (A >= S) break;
			const q = ArrayBuffer.isView(b) ? b.byteLength : b.size;
			if (p && q <= p) p -= q, h -= q;
			else {
				let g;
				ArrayBuffer.isView(b) ? (g = b.subarray(p, Math.min(q, h)), A += g.byteLength) : (g = b.slice(p, Math.min(q, h)), A += g.size), h -= q, w.push(g), p = 0;
			}
		}
		const T = new ze([], { type: String(f).toLowerCase() });
		return X(T, bt, S), X(T, ve, w), T;
	}
	get [Symbol.toStringTag]() {
		return "Blob";
	}
	static [Symbol.hasInstance](o) {
		return o && typeof o == "object" && typeof o.constructor == "function" && (typeof o.stream == "function" || typeof o.arrayBuffer == "function") && /^(Blob|File)$/.test(o[Symbol.toStringTag]);
	}
}, ve = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap(), n$1(ze, "Blob"), ze);
Object.defineProperties(gi.prototype, {
	size: { enumerable: true },
	type: { enumerable: true },
	slice: { enumerable: true }
});
var ut = gi;
var qn = (mt = class extends ut {
	constructor(a, f, l = {}) {
		if (arguments.length < 2) throw new TypeError(`Failed to construct 'File': 2 arguments required, but only ${arguments.length} present.`);
		super(a, l);
		be(this, It, 0);
		be(this, Ft, "");
		l === null && (l = {});
		const p = l.lastModified === void 0 ? Date.now() : Number(l.lastModified);
		Number.isNaN(p) || X(this, It, p), X(this, Ft, String(f));
	}
	get name() {
		return O(this, Ft);
	}
	get lastModified() {
		return O(this, It);
	}
	get [Symbol.toStringTag]() {
		return "File";
	}
	static [Symbol.hasInstance](a) {
		return !!a && a instanceof ut && /^(File)$/.test(a[Symbol.toStringTag]);
	}
}, It = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), n$1(mt, "File"), mt);
/*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */ var { toStringTag: Wt, iterator: Qs, hasInstance: Ys } = Symbol, _i = Math.random, Gs = "append,set,get,getAll,delete,keys,values,entries,forEach,constructor".split(","), Si = n$1((i, o, a) => (i += "", /^(Blob|File)$/.test(o && o[Wt]) ? [(a = a !== void 0 ? a + "" : o[Wt] == "File" ? o.name : "blob", i), o.name !== a || o[Wt] == "blob" ? new qn([o], a, o) : o] : [i, o + ""]), "f"), On = n$1((i, o) => (o ? i : i.replace(/\r?\n|\r/g, `\r
`)).replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22"), "e$1"), Ue = n$1((i, o, a) => {
	if (o.length < a) throw new TypeError(`Failed to execute '${i}' on 'FormData': ${a} arguments required, but only ${o.length} present.`);
}, "x");
var br = (yt = class {
	constructor(...o) {
		be(this, ee, []);
		if (o.length) throw new TypeError("Failed to construct 'FormData': parameter 1 is not of type 'HTMLFormElement'.");
	}
	get [Wt]() {
		return "FormData";
	}
	[Qs]() {
		return this.entries();
	}
	static [Ys](o) {
		return o && typeof o == "object" && o[Wt] === "FormData" && !Gs.some((a) => typeof o[a] != "function");
	}
	append(...o) {
		Ue("append", arguments, 2), O(this, ee).push(Si(...o));
	}
	delete(o) {
		Ue("delete", arguments, 1), o += "", X(this, ee, O(this, ee).filter(([a]) => a !== o));
	}
	get(o) {
		Ue("get", arguments, 1), o += "";
		for (var a = O(this, ee), f = a.length, l = 0; l < f; l++) if (a[l][0] === o) return a[l][1];
		return null;
	}
	getAll(o, a) {
		return Ue("getAll", arguments, 1), a = [], o += "", O(this, ee).forEach((f) => f[0] === o && a.push(f[1])), a;
	}
	has(o) {
		return Ue("has", arguments, 1), o += "", O(this, ee).some((a) => a[0] === o);
	}
	forEach(o, a) {
		Ue("forEach", arguments, 1);
		for (var [f, l] of this) o.call(a, l, f, this);
	}
	set(...o) {
		Ue("set", arguments, 2);
		var a = [], f = true;
		o = Si(...o), O(this, ee).forEach((l) => {
			l[0] === o[0] ? f && (f = !a.push(o)) : a.push(l);
		}), f && a.push(o), X(this, ee, a);
	}
	*entries() {
		yield* O(this, ee);
	}
	*keys() {
		for (var [o] of this) yield o;
	}
	*values() {
		for (var [, o] of this) yield o;
	}
}, ee = /* @__PURE__ */ new WeakMap(), n$1(yt, "FormData"), yt);
function Zs(i, o = ut) {
	var a = `${_i()}${_i()}`.replace(/\./g, "").slice(-28).padStart(32, "-"), f = [], l = `--${a}\r
Content-Disposition: form-data; name="`;
	return i.forEach((p, h) => typeof p == "string" ? f.push(l + On(h) + `"\r
\r
${p.replace(/\r(?!\n)|(?<!\r)\n/g, `\r
`)}\r
`) : f.push(l + On(h) + `"; filename="${On(p.name, 1)}"\r
Content-Type: ${p.type || "application/octet-stream"}\r
\r
`, p, `\r
`)), f.push(`--${a}--`), new o(f, { type: "multipart/form-data; boundary=" + a });
}
n$1(Zs, "formDataToBlob");
var Un = class Un extends Error {
	constructor(o, a) {
		super(o), Error.captureStackTrace(this, this.constructor), this.type = a;
	}
	get name() {
		return this.constructor.name;
	}
	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}
};
n$1(Un, "FetchBaseError");
var ft = Un;
var xn = class xn extends ft {
	constructor(o, a, f) {
		super(o, a), f && (this.code = this.errno = f.code, this.erroredSysCall = f.syscall);
	}
};
n$1(xn, "FetchError");
var G = xn;
var mr = Symbol.toStringTag;
var wi = n$1((i) => typeof i == "object" && typeof i.append == "function" && typeof i.delete == "function" && typeof i.get == "function" && typeof i.getAll == "function" && typeof i.has == "function" && typeof i.set == "function" && typeof i.sort == "function" && i[mr] === "URLSearchParams", "isURLSearchParameters");
var yr = n$1((i) => i && typeof i == "object" && typeof i.arrayBuffer == "function" && typeof i.type == "string" && typeof i.stream == "function" && typeof i.constructor == "function" && /^(Blob|File)$/.test(i[mr]), "isBlob");
var Ks = n$1((i) => typeof i == "object" && (i[mr] === "AbortSignal" || i[mr] === "EventTarget"), "isAbortSignal");
var Js = n$1((i, o) => {
	const a = new URL(o).hostname, f = new URL(i).hostname;
	return a === f || a.endsWith(`.${f}`);
}, "isDomainOrSubdomain");
var Xs = n$1((i, o) => {
	return new URL(o).protocol === new URL(i).protocol;
}, "isSameProtocol");
var el = promisify(me.pipeline);
var H = Symbol("Body internals");
var Nn = class Nn {
	constructor(o, { size: a = 0 } = {}) {
		let f = null;
		o === null ? o = null : wi(o) ? o = Buffer$1.from(o.toString()) : yr(o) || Buffer$1.isBuffer(o) || (types.isAnyArrayBuffer(o) ? o = Buffer$1.from(o) : ArrayBuffer.isView(o) ? o = Buffer$1.from(o.buffer, o.byteOffset, o.byteLength) : o instanceof me || (o instanceof br ? (o = Zs(o), f = o.type.split("=")[1]) : o = Buffer$1.from(String(o))));
		let l = o;
		Buffer$1.isBuffer(o) ? l = me.Readable.from(o) : yr(o) && (l = me.Readable.from(o.stream())), this[H] = {
			body: o,
			stream: l,
			boundary: f,
			disturbed: false,
			error: null
		}, this.size = a, o instanceof me && o.on("error", (p) => {
			const h = p instanceof ft ? p : new G(`Invalid response body while trying to fetch ${this.url}: ${p.message}`, "system", p);
			this[H].error = h;
		});
	}
	get body() {
		return this[H].stream;
	}
	get bodyUsed() {
		return this[H].disturbed;
	}
	async arrayBuffer() {
		const { buffer: o, byteOffset: a, byteLength: f } = await zn(this);
		return o.slice(a, a + f);
	}
	async formData() {
		const o = this.headers.get("content-type");
		if (o.startsWith("application/x-www-form-urlencoded")) {
			const f = new br(), l = new URLSearchParams(await this.text());
			for (const [p, h] of l) f.append(p, h);
			return f;
		}
		const { toFormData: a } = await import('../build/multipart-parser-Cx0K5B3U.mjs');
		return a(this.body, o);
	}
	async blob() {
		const o = this.headers && this.headers.get("content-type") || this[H].body && this[H].body.type || "";
		return new ut([await this.arrayBuffer()], { type: o });
	}
	async json() {
		const o = await this.text();
		return JSON.parse(o);
	}
	async text() {
		const o = await zn(this);
		return new TextDecoder().decode(o);
	}
	buffer() {
		return zn(this);
	}
};
n$1(Nn, "Body");
var xe = Nn;
xe.prototype.buffer = deprecate(xe.prototype.buffer, "Please use 'response.arrayBuffer()' instead of 'response.buffer()'", "node-fetch#buffer"), Object.defineProperties(xe.prototype, {
	body: { enumerable: true },
	bodyUsed: { enumerable: true },
	arrayBuffer: { enumerable: true },
	blob: { enumerable: true },
	json: { enumerable: true },
	text: { enumerable: true },
	data: { get: deprecate(() => {}, "data doesn't exist, use json(), text(), arrayBuffer(), or body instead", "https://github.com/node-fetch/node-fetch/issues/1000 (response)") }
});
async function zn(i) {
	if (i[H].disturbed) throw new TypeError(`body used already for: ${i.url}`);
	if (i[H].disturbed = true, i[H].error) throw i[H].error;
	const { body: o } = i;
	if (o === null) return Buffer$1.alloc(0);
	if (!(o instanceof me)) return Buffer$1.alloc(0);
	const a = [];
	let f = 0;
	try {
		for await (const l of o) {
			if (i.size > 0 && f + l.length > i.size) {
				const p = new G(`content size at ${i.url} over limit: ${i.size}`, "max-size");
				throw o.destroy(p), p;
			}
			f += l.length, a.push(l);
		}
	} catch (l) {
		throw l instanceof ft ? l : new G(`Invalid response body while trying to fetch ${i.url}: ${l.message}`, "system", l);
	}
	if (o.readableEnded === true || o._readableState.ended === true) try {
		return a.every((l) => typeof l == "string") ? Buffer$1.from(a.join("")) : Buffer$1.concat(a, f);
	} catch (l) {
		throw new G(`Could not create Buffer from response body for ${i.url}: ${l.message}`, "system", l);
	}
	else throw new G(`Premature close of server response while trying to fetch ${i.url}`);
}
n$1(zn, "consumeBody");
var In = n$1((i, o) => {
	let a, f, { body: l } = i[H];
	if (i.bodyUsed) throw new Error("cannot clone body after it is used");
	return l instanceof me && typeof l.getBoundary != "function" && (a = new PassThrough({ highWaterMark: o }), f = new PassThrough({ highWaterMark: o }), l.pipe(a), l.pipe(f), i[H].stream = a, l = f), l;
}, "clone");
var tl = deprecate((i) => i.getBoundary(), "form-data doesn't follow the spec and requires special treatment. Use alternative package", "https://github.com/node-fetch/node-fetch/issues/1167");
var Ri = n$1((i, o) => i === null ? null : typeof i == "string" ? "text/plain;charset=UTF-8" : wi(i) ? "application/x-www-form-urlencoded;charset=UTF-8" : yr(i) ? i.type || null : Buffer$1.isBuffer(i) || types.isAnyArrayBuffer(i) || ArrayBuffer.isView(i) ? null : i instanceof br ? `multipart/form-data; boundary=${o[H].boundary}` : i && typeof i.getBoundary == "function" ? `multipart/form-data;boundary=${tl(i)}` : i instanceof me ? null : "text/plain;charset=UTF-8", "extractContentType");
var rl = n$1((i) => {
	const { body: o } = i[H];
	return o === null ? 0 : yr(o) ? o.size : Buffer$1.isBuffer(o) ? o.length : o && typeof o.getLengthSync == "function" && o.hasKnownLength && o.hasKnownLength() ? o.getLengthSync() : null;
}, "getTotalBytes");
var nl = n$1(async (i, { body: o }) => {
	o === null ? i.end() : await el(o, i);
}, "writeToStream");
var gr = typeof Bt.validateHeaderName == "function" ? Bt.validateHeaderName : (i) => {
	if (!/^[\^`\-\w!#$%&'*+.|~]+$/.test(i)) {
		const o = /* @__PURE__ */ new TypeError(`Header name must be a valid HTTP token [${i}]`);
		throw Object.defineProperty(o, "code", { value: "ERR_INVALID_HTTP_TOKEN" }), o;
	}
};
var Fn = typeof Bt.validateHeaderValue == "function" ? Bt.validateHeaderValue : (i, o) => {
	if (/[^\t\u0020-\u007E\u0080-\u00FF]/.test(o)) {
		const a = /* @__PURE__ */ new TypeError(`Invalid character in header content ["${i}"]`);
		throw Object.defineProperty(a, "code", { value: "ERR_INVALID_CHAR" }), a;
	}
};
var Pr = class Pr extends URLSearchParams {
	constructor(o) {
		let a = [];
		if (o instanceof Pr) {
			const f = o.raw();
			for (const [l, p] of Object.entries(f)) a.push(...p.map((h) => [l, h]));
		} else if (o != null) if (typeof o == "object" && !types.isBoxedPrimitive(o)) {
			const f = o[Symbol.iterator];
			if (f == null) a.push(...Object.entries(o));
			else {
				if (typeof f != "function") throw new TypeError("Header pairs must be iterable");
				a = [...o].map((l) => {
					if (typeof l != "object" || types.isBoxedPrimitive(l)) throw new TypeError("Each header pair must be an iterable object");
					return [...l];
				}).map((l) => {
					if (l.length !== 2) throw new TypeError("Each header pair must be a name/value tuple");
					return [...l];
				});
			}
		} else throw new TypeError("Failed to construct 'Headers': The provided value is not of type '(sequence<sequence<ByteString>> or record<ByteString, ByteString>)");
		return a = a.length > 0 ? a.map(([f, l]) => (gr(f), Fn(f, String(l)), [String(f).toLowerCase(), String(l)])) : void 0, super(a), new Proxy(this, { get(f, l, p) {
			switch (l) {
				case "append":
				case "set": return (h, S) => (gr(h), Fn(h, String(S)), URLSearchParams.prototype[l].call(f, String(h).toLowerCase(), String(S)));
				case "delete":
				case "has":
				case "getAll": return (h) => (gr(h), URLSearchParams.prototype[l].call(f, String(h).toLowerCase()));
				case "keys": return () => (f.sort(), new Set(URLSearchParams.prototype.keys.call(f)).keys());
				default: return Reflect.get(f, l, p);
			}
		} });
	}
	get [Symbol.toStringTag]() {
		return this.constructor.name;
	}
	toString() {
		return Object.prototype.toString.call(this);
	}
	get(o) {
		const a = this.getAll(o);
		if (a.length === 0) return null;
		let f = a.join(", ");
		return /^content-encoding$/i.test(o) && (f = f.toLowerCase()), f;
	}
	forEach(o, a = void 0) {
		for (const f of this.keys()) Reflect.apply(o, a, [
			this.get(f),
			f,
			this
		]);
	}
	*values() {
		for (const o of this.keys()) yield this.get(o);
	}
	*entries() {
		for (const o of this.keys()) yield [o, this.get(o)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	raw() {
		return [...this.keys()].reduce((o, a) => (o[a] = this.getAll(a), o), {});
	}
	[Symbol.for("nodejs.util.inspect.custom")]() {
		return [...this.keys()].reduce((o, a) => {
			const f = this.getAll(a);
			return a === "host" ? o[a] = f[0] : o[a] = f.length > 1 ? f : f[0], o;
		}, {});
	}
};
n$1(Pr, "Headers");
var ye = Pr;
Object.defineProperties(ye.prototype, [
	"get",
	"entries",
	"forEach",
	"values"
].reduce((i, o) => (i[o] = { enumerable: true }, i), {}));
function ol(i = []) {
	return new ye(i.reduce((o, a, f, l) => (f % 2 === 0 && o.push(l.slice(f, f + 2)), o), []).filter(([o, a]) => {
		try {
			return gr(o), Fn(o, String(a)), !0;
		} catch {
			return false;
		}
	}));
}
n$1(ol, "fromRawHeaders");
var il = /* @__PURE__ */ new Set([
	301,
	302,
	303,
	307,
	308
]);
var jn = n$1((i) => il.has(i), "isRedirect");
var se = Symbol("Response internals");
var Ne = class Ne extends xe {
	constructor(o = null, a = {}) {
		super(o, a);
		const f = a.status != null ? a.status : 200, l = new ye(a.headers);
		if (o !== null && !l.has("Content-Type")) {
			const p = Ri(o, this);
			p && l.append("Content-Type", p);
		}
		this[se] = {
			type: "default",
			url: a.url,
			status: f,
			statusText: a.statusText || "",
			headers: l,
			counter: a.counter,
			highWaterMark: a.highWaterMark
		};
	}
	get type() {
		return this[se].type;
	}
	get url() {
		return this[se].url || "";
	}
	get status() {
		return this[se].status;
	}
	get ok() {
		return this[se].status >= 200 && this[se].status < 300;
	}
	get redirected() {
		return this[se].counter > 0;
	}
	get statusText() {
		return this[se].statusText;
	}
	get headers() {
		return this[se].headers;
	}
	get highWaterMark() {
		return this[se].highWaterMark;
	}
	clone() {
		return new Ne(In(this, this.highWaterMark), {
			type: this.type,
			url: this.url,
			status: this.status,
			statusText: this.statusText,
			headers: this.headers,
			ok: this.ok,
			redirected: this.redirected,
			size: this.size,
			highWaterMark: this.highWaterMark
		});
	}
	static redirect(o, a = 302) {
		if (!jn(a)) throw new RangeError("Failed to execute \"redirect\" on \"response\": Invalid status code");
		return new Ne(null, {
			headers: { location: new URL(o).toString() },
			status: a
		});
	}
	static error() {
		const o = new Ne(null, {
			status: 0,
			statusText: ""
		});
		return o[se].type = "error", o;
	}
	static json(o = void 0, a = {}) {
		const f = JSON.stringify(o);
		if (f === void 0) throw new TypeError("data is not JSON serializable");
		const l = new ye(a && a.headers);
		return l.has("content-type") || l.set("content-type", "application/json"), new Ne(f, {
			...a,
			headers: l
		});
	}
	get [Symbol.toStringTag]() {
		return "Response";
	}
};
n$1(Ne, "Response");
var le = Ne;
Object.defineProperties(le.prototype, {
	type: { enumerable: true },
	url: { enumerable: true },
	status: { enumerable: true },
	ok: { enumerable: true },
	redirected: { enumerable: true },
	statusText: { enumerable: true },
	headers: { enumerable: true },
	clone: { enumerable: true }
});
var al = n$1((i) => {
	if (i.search) return i.search;
	const o = i.href.length - 1, a = i.hash || (i.href[o] === "#" ? "#" : "");
	return i.href[o - a.length] === "?" ? "?" : "";
}, "getSearch");
function Ti(i, o = false) {
	return i == null || (i = new URL(i), /^(about|blob|data):$/.test(i.protocol)) ? "no-referrer" : (i.username = "", i.password = "", i.hash = "", o && (i.pathname = "", i.search = ""), i);
}
n$1(Ti, "stripURLForUseAsAReferrer");
var Ci = /* @__PURE__ */ new Set([
	"",
	"no-referrer",
	"no-referrer-when-downgrade",
	"same-origin",
	"origin",
	"strict-origin",
	"origin-when-cross-origin",
	"strict-origin-when-cross-origin",
	"unsafe-url"
]);
var sl = "strict-origin-when-cross-origin";
function ll(i) {
	if (!Ci.has(i)) throw new TypeError(`Invalid referrerPolicy: ${i}`);
	return i;
}
n$1(ll, "validateReferrerPolicy");
function ul(i) {
	if (/^(http|ws)s:$/.test(i.protocol)) return true;
	const o = i.host.replace(/(^\[)|(]$)/g, ""), a = isIP(o);
	return a === 4 && /^127\./.test(o) || a === 6 && /^(((0+:){7})|(::(0+:){0,6}))0*1$/.test(o) ? true : i.host === "localhost" || i.host.endsWith(".localhost") ? false : i.protocol === "file:";
}
n$1(ul, "isOriginPotentiallyTrustworthy");
function ct(i) {
	return /^about:(blank|srcdoc)$/.test(i) || i.protocol === "data:" || /^(blob|filesystem):$/.test(i.protocol) ? true : ul(i);
}
n$1(ct, "isUrlPotentiallyTrustworthy");
function fl(i, { referrerURLCallback: o, referrerOriginCallback: a } = {}) {
	if (i.referrer === "no-referrer" || i.referrerPolicy === "") return null;
	const f = i.referrerPolicy;
	if (i.referrer === "about:client") return "no-referrer";
	const l = i.referrer;
	let p = Ti(l), h = Ti(l, true);
	p.toString().length > 4096 && (p = h), o && (p = o(p)), a && (h = a(h));
	const S = new URL(i.url);
	switch (f) {
		case "no-referrer": return "no-referrer";
		case "origin": return h;
		case "unsafe-url": return p;
		case "strict-origin": return ct(p) && !ct(S) ? "no-referrer" : h.toString();
		case "strict-origin-when-cross-origin": return p.origin === S.origin ? p : ct(p) && !ct(S) ? "no-referrer" : h;
		case "same-origin": return p.origin === S.origin ? p : "no-referrer";
		case "origin-when-cross-origin": return p.origin === S.origin ? p : h;
		case "no-referrer-when-downgrade": return ct(p) && !ct(S) ? "no-referrer" : p;
		default: throw new TypeError(`Invalid referrerPolicy: ${f}`);
	}
}
n$1(fl, "determineRequestsReferrer");
function cl(i) {
	const o = (i.get("referrer-policy") || "").split(/[,\s]+/);
	let a = "";
	for (const f of o) f && Ci.has(f) && (a = f);
	return a;
}
n$1(cl, "parseReferrerPolicyFromHeader");
var $ = Symbol("Request internals");
var qt = n$1((i) => typeof i == "object" && typeof i[$] == "object", "isRequest");
var dl = deprecate(() => {}, ".data is not a valid RequestInit property, use .body instead", "https://github.com/node-fetch/node-fetch/issues/1000 (request)");
var vr = class vr extends xe {
	constructor(o, a = {}) {
		let f;
		if (qt(o) ? f = new URL(o.url) : (f = new URL(o), o = {}), f.username !== "" || f.password !== "") throw new TypeError(`${f} is an url with embedded credentials.`);
		let l = a.method || o.method || "GET";
		if (/^(delete|get|head|options|post|put)$/i.test(l) && (l = l.toUpperCase()), !qt(a) && "data" in a && dl(), (a.body != null || qt(o) && o.body !== null) && (l === "GET" || l === "HEAD")) throw new TypeError("Request with GET/HEAD method cannot have body");
		const p = a.body ? a.body : qt(o) && o.body !== null ? In(o) : null;
		super(p, { size: a.size || o.size || 0 });
		const h = new ye(a.headers || o.headers || {});
		if (p !== null && !h.has("Content-Type")) {
			const w = Ri(p, this);
			w && h.set("Content-Type", w);
		}
		let S = qt(o) ? o.signal : null;
		if ("signal" in a && (S = a.signal), S != null && !Ks(S)) throw new TypeError("Expected signal to be an instanceof AbortSignal or EventTarget");
		let v = a.referrer == null ? o.referrer : a.referrer;
		if (v === "") v = "no-referrer";
		else if (v) {
			const w = new URL(v);
			v = /^about:(\/\/)?client$/.test(w) ? "client" : w;
		} else v = void 0;
		this[$] = {
			method: l,
			redirect: a.redirect || o.redirect || "follow",
			headers: h,
			parsedURL: f,
			signal: S,
			referrer: v
		}, this.follow = a.follow === void 0 ? o.follow === void 0 ? 20 : o.follow : a.follow, this.compress = a.compress === void 0 ? o.compress === void 0 ? true : o.compress : a.compress, this.counter = a.counter || o.counter || 0, this.agent = a.agent || o.agent, this.highWaterMark = a.highWaterMark || o.highWaterMark || 16384, this.insecureHTTPParser = a.insecureHTTPParser || o.insecureHTTPParser || false, this.referrerPolicy = a.referrerPolicy || o.referrerPolicy || "";
	}
	get method() {
		return this[$].method;
	}
	get url() {
		return format(this[$].parsedURL);
	}
	get headers() {
		return this[$].headers;
	}
	get redirect() {
		return this[$].redirect;
	}
	get signal() {
		return this[$].signal;
	}
	get referrer() {
		if (this[$].referrer === "no-referrer") return "";
		if (this[$].referrer === "client") return "about:client";
		if (this[$].referrer) return this[$].referrer.toString();
	}
	get referrerPolicy() {
		return this[$].referrerPolicy;
	}
	set referrerPolicy(o) {
		this[$].referrerPolicy = ll(o);
	}
	clone() {
		return new vr(this);
	}
	get [Symbol.toStringTag]() {
		return "Request";
	}
};
n$1(vr, "Request");
var dt = vr;
Object.defineProperties(dt.prototype, {
	method: { enumerable: true },
	url: { enumerable: true },
	headers: { enumerable: true },
	redirect: { enumerable: true },
	clone: { enumerable: true },
	signal: { enumerable: true },
	referrer: { enumerable: true },
	referrerPolicy: { enumerable: true }
});
var hl = n$1((i) => {
	const { parsedURL: o } = i[$], a = new ye(i[$].headers);
	a.has("Accept") || a.set("Accept", "*/*");
	let f = null;
	if (i.body === null && /^(post|put)$/i.test(i.method) && (f = "0"), i.body !== null) {
		const S = rl(i);
		typeof S == "number" && !Number.isNaN(S) && (f = String(S));
	}
	f && a.set("Content-Length", f), i.referrerPolicy === "" && (i.referrerPolicy = sl), i.referrer && i.referrer !== "no-referrer" ? i[$].referrer = fl(i) : i[$].referrer = "no-referrer", i[$].referrer instanceof URL && a.set("Referer", i.referrer), a.has("User-Agent") || a.set("User-Agent", "node-fetch"), i.compress && !a.has("Accept-Encoding") && a.set("Accept-Encoding", "gzip, deflate, br");
	let { agent: l } = i;
	typeof l == "function" && (l = l(o));
	const p = al(o);
	return {
		parsedURL: o,
		options: {
			path: o.pathname + p,
			method: i.method,
			headers: a[Symbol.for("nodejs.util.inspect.custom")](),
			insecureHTTPParser: i.insecureHTTPParser,
			agent: l
		}
	};
}, "getNodeRequestOptions");
var Hn = class Hn extends ft {
	constructor(o, a = "aborted") {
		super(o, a);
	}
};
n$1(Hn, "AbortError");
var _r = Hn;
/*! node-domexception. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */ var Ln;
var Pi;
function pl() {
	if (Pi) return Ln;
	if (Pi = 1, !globalThis.DOMException) try {
		const { MessageChannel: i } = __require("worker_threads"), o = new i().port1, a = /* @__PURE__ */ new ArrayBuffer();
		o.postMessage(a, [a, a]);
	} catch (i) {
		i.constructor.name === "DOMException" && (globalThis.DOMException = i.constructor);
	}
	return Ln = globalThis.DOMException, Ln;
}
n$1(pl, "requireNodeDomexception");
var ml = f(pl()), { stat: $n } = promises;
n$1((i, o) => vi(statSync(i), i, o), "blobFromSync");
n$1((i, o) => $n(i).then((a) => vi(a, i, o)), "blobFrom");
n$1((i, o) => $n(i).then((a) => Ei(a, i, o)), "fileFrom");
n$1((i, o) => Ei(statSync(i), i, o), "fileFromSync");
var vi = n$1((i, o, a = "") => new ut([new Sr({
	path: o,
	size: i.size,
	lastModified: i.mtimeMs,
	start: 0
})], { type: a }), "fromBlob"), Ei = n$1((i, o, a = "") => new qn([new Sr({
	path: o,
	size: i.size,
	lastModified: i.mtimeMs,
	start: 0
})], basename(o), {
	type: a,
	lastModified: i.mtimeMs
}), "fromFile"), Er = class Er {
	constructor(o) {
		be(this, He);
		be(this, Ve);
		X(this, He, o.path), X(this, Ve, o.start), this.size = o.size, this.lastModified = o.lastModified;
	}
	slice(o, a) {
		return new Er({
			path: O(this, He),
			lastModified: this.lastModified,
			size: a - o,
			start: O(this, Ve) + o
		});
	}
	async *stream() {
		const { mtimeMs: o } = await $n(O(this, He));
		if (o > this.lastModified) throw new ml("The requested file could not be read, typically due to permission problems that have occurred after a reference to a file was acquired.", "NotReadableError");
		yield* createReadStream(O(this, He), {
			start: O(this, Ve),
			end: O(this, Ve) + this.size - 1
		});
	}
	get [Symbol.toStringTag]() {
		return "Blob";
	}
};
He = /* @__PURE__ */ new WeakMap(), Ve = /* @__PURE__ */ new WeakMap(), n$1(Er, "BlobDataItem");
var Sr = Er;
var wl = /* @__PURE__ */ new Set([
	"data:",
	"http:",
	"https:"
]);
async function Ai(i, o) {
	return new Promise((a, f) => {
		const l = new dt(i, o), { parsedURL: p, options: h } = hl(l);
		if (!wl.has(p.protocol)) throw new TypeError(`node-fetch cannot load ${i}. URL scheme "${p.protocol.replace(/:$/, "")}" is not supported.`);
		if (p.protocol === "data:") {
			const g = Us(l.url);
			a(new le(g, { headers: { "Content-Type": g.typeFull } }));
			return;
		}
		const S = (p.protocol === "https:" ? zs : Bt).request, { signal: v } = l;
		let w = null;
		const A = n$1(() => {
			const g = new _r("The operation was aborted.");
			f(g), l.body && l.body instanceof me.Readable && l.body.destroy(g), w && w.body && w.body.emit("error", g);
		}, "abort");
		if (v && v.aborted) {
			A();
			return;
		}
		const T = n$1(() => {
			A(), q();
		}, "abortAndFinalize"), b = S(p.toString(), h);
		v && v.addEventListener("abort", T);
		const q = n$1(() => {
			b.abort(), v && v.removeEventListener("abort", T);
		}, "finalize");
		b.on("error", (g) => {
			f(new G(`request to ${l.url} failed, reason: ${g.message}`, "system", g)), q();
		}), Rl(b, (g) => {
			w && w.body && w.body.destroy(g);
		}), process.version < "v14" && b.on("socket", (g) => {
			let V;
			g.prependListener("end", () => {
				V = g._eventsCount;
			}), g.prependListener("close", (I) => {
				if (w && V < g._eventsCount && !I) {
					const F = /* @__PURE__ */ new Error("Premature close");
					F.code = "ERR_STREAM_PREMATURE_CLOSE", w.body.emit("error", F);
				}
			});
		}), b.on("response", (g) => {
			b.setTimeout(0);
			const V = ol(g.rawHeaders);
			if (jn(g.statusCode)) {
				const z = V.get("Location");
				let j = null;
				try {
					j = z === null ? null : new URL(z, l.url);
				} catch {
					if (l.redirect !== "manual") {
						f(new G(`uri requested responds with an invalid redirect URL: ${z}`, "invalid-redirect")), q();
						return;
					}
				}
				switch (l.redirect) {
					case "error":
						f(new G(`uri requested responds with a redirect, redirect mode is set to error: ${l.url}`, "no-redirect")), q();
						return;
					case "manual": break;
					case "follow": {
						if (j === null) break;
						if (l.counter >= l.follow) {
							f(new G(`maximum redirect reached at: ${l.url}`, "max-redirect")), q();
							return;
						}
						const U = {
							headers: new ye(l.headers),
							follow: l.follow,
							counter: l.counter + 1,
							agent: l.agent,
							compress: l.compress,
							method: l.method,
							body: In(l),
							signal: l.signal,
							size: l.size,
							referrer: l.referrer,
							referrerPolicy: l.referrerPolicy
						};
						if (!Js(l.url, j) || !Xs(l.url, j)) for (const jt of [
							"authorization",
							"www-authenticate",
							"cookie",
							"cookie2"
						]) U.headers.delete(jt);
						if (g.statusCode !== 303 && l.body && o.body instanceof me.Readable) {
							f(new G("Cannot follow redirect with body being a readable stream", "unsupported-redirect")), q();
							return;
						}
						(g.statusCode === 303 || (g.statusCode === 301 || g.statusCode === 302) && l.method === "POST") && (U.method = "GET", U.body = void 0, U.headers.delete("content-length"));
						const D = cl(V);
						D && (U.referrerPolicy = D), a(Ai(new dt(j, U))), q();
						return;
					}
					default: return f(/* @__PURE__ */ new TypeError(`Redirect option '${l.redirect}' is not a valid value of RequestRedirect`));
				}
			}
			v && g.once("end", () => {
				v.removeEventListener("abort", T);
			});
			let I = pipeline(g, new PassThrough(), (z) => {
				z && f(z);
			});
			process.version < "v12.10" && g.on("aborted", T);
			const F = {
				url: l.url,
				status: g.statusCode,
				statusText: g.statusMessage,
				headers: V,
				size: l.size,
				counter: l.counter,
				highWaterMark: l.highWaterMark
			}, Q = V.get("Content-Encoding");
			if (!l.compress || l.method === "HEAD" || Q === null || g.statusCode === 204 || g.statusCode === 304) {
				w = new le(I, F), a(w);
				return;
			}
			const ge = {
				flush: st.Z_SYNC_FLUSH,
				finishFlush: st.Z_SYNC_FLUSH
			};
			if (Q === "gzip" || Q === "x-gzip") {
				I = pipeline(I, st.createGunzip(ge), (z) => {
					z && f(z);
				}), w = new le(I, F), a(w);
				return;
			}
			if (Q === "deflate" || Q === "x-deflate") {
				const z = pipeline(g, new PassThrough(), (j) => {
					j && f(j);
				});
				z.once("data", (j) => {
					(j[0] & 15) === 8 ? I = pipeline(I, st.createInflate(), (U) => {
						U && f(U);
					}) : I = pipeline(I, st.createInflateRaw(), (U) => {
						U && f(U);
					}), w = new le(I, F), a(w);
				}), z.once("end", () => {
					w || (w = new le(I, F), a(w));
				});
				return;
			}
			if (Q === "br") {
				I = pipeline(I, st.createBrotliDecompress(), (z) => {
					z && f(z);
				}), w = new le(I, F), a(w);
				return;
			}
			w = new le(I, F), a(w);
		}), nl(b, l).catch(f);
	});
}
n$1(Ai, "fetch$1");
function Rl(i, o) {
	const a = Buffer$1.from(`0\r
\r
`);
	let f = false, l = false, p;
	i.on("response", (h) => {
		const { headers: S } = h;
		f = S["transfer-encoding"] === "chunked" && !S["content-length"];
	}), i.on("socket", (h) => {
		const S = n$1(() => {
			if (f && !l) {
				const w = /* @__PURE__ */ new Error("Premature close");
				w.code = "ERR_STREAM_PREMATURE_CLOSE", o(w);
			}
		}, "onSocketClose"), v = n$1((w) => {
			l = Buffer$1.compare(w.slice(-5), a) === 0, !l && p && (l = Buffer$1.compare(p.slice(-3), a.slice(0, 3)) === 0 && Buffer$1.compare(w.slice(-2), a.slice(3)) === 0), p = w;
		}, "onData");
		h.prependListener("close", S), h.on("data", v), i.on("close", () => {
			h.removeListener("close", S), h.removeListener("data", v);
		});
	});
}
n$1(Rl, "fixResponseChunkedTransferBadEnding");
var Bi = /* @__PURE__ */ new WeakMap();
var Dn = /* @__PURE__ */ new WeakMap();
function W(i) {
	const o = Bi.get(i);
	return console.assert(o != null, "'this' is expected an Event object, but got", i), o;
}
n$1(W, "pd");
function ki(i) {
	if (i.passiveListener != null) {
		typeof console < "u" && typeof console.error == "function" && console.error("Unable to preventDefault inside passive event listener invocation.", i.passiveListener);
		return;
	}
	i.event.cancelable && (i.canceled = true, typeof i.event.preventDefault == "function" && i.event.preventDefault());
}
n$1(ki, "setCancelFlag");
function ht(i, o) {
	Bi.set(this, {
		eventTarget: i,
		event: o,
		eventPhase: 2,
		currentTarget: i,
		canceled: false,
		stopped: false,
		immediateStopped: false,
		passiveListener: null,
		timeStamp: o.timeStamp || Date.now()
	}), Object.defineProperty(this, "isTrusted", {
		value: false,
		enumerable: true
	});
	const a = Object.keys(o);
	for (let f = 0; f < a.length; ++f) {
		const l = a[f];
		l in this || Object.defineProperty(this, l, Wi(l));
	}
}
n$1(ht, "Event"), ht.prototype = {
	get type() {
		return W(this).event.type;
	},
	get target() {
		return W(this).eventTarget;
	},
	get currentTarget() {
		return W(this).currentTarget;
	},
	composedPath() {
		const i = W(this).currentTarget;
		return i == null ? [] : [i];
	},
	get NONE() {
		return 0;
	},
	get CAPTURING_PHASE() {
		return 1;
	},
	get AT_TARGET() {
		return 2;
	},
	get BUBBLING_PHASE() {
		return 3;
	},
	get eventPhase() {
		return W(this).eventPhase;
	},
	stopPropagation() {
		const i = W(this);
		i.stopped = true, typeof i.event.stopPropagation == "function" && i.event.stopPropagation();
	},
	stopImmediatePropagation() {
		const i = W(this);
		i.stopped = true, i.immediateStopped = true, typeof i.event.stopImmediatePropagation == "function" && i.event.stopImmediatePropagation();
	},
	get bubbles() {
		return !!W(this).event.bubbles;
	},
	get cancelable() {
		return !!W(this).event.cancelable;
	},
	preventDefault() {
		ki(W(this));
	},
	get defaultPrevented() {
		return W(this).canceled;
	},
	get composed() {
		return !!W(this).event.composed;
	},
	get timeStamp() {
		return W(this).timeStamp;
	},
	get srcElement() {
		return W(this).eventTarget;
	},
	get cancelBubble() {
		return W(this).stopped;
	},
	set cancelBubble(i) {
		if (!i) return;
		const o = W(this);
		o.stopped = true, typeof o.event.cancelBubble == "boolean" && (o.event.cancelBubble = true);
	},
	get returnValue() {
		return !W(this).canceled;
	},
	set returnValue(i) {
		i || ki(W(this));
	},
	initEvent() {}
}, Object.defineProperty(ht.prototype, "constructor", {
	value: ht,
	configurable: true,
	writable: true
});
function Wi(i) {
	return {
		get() {
			return W(this).event[i];
		},
		set(o) {
			W(this).event[i] = o;
		},
		configurable: true,
		enumerable: true
	};
}
n$1(Wi, "defineRedirectDescriptor");
function Tl(i) {
	return {
		value() {
			const o = W(this).event;
			return o[i].apply(o, arguments);
		},
		configurable: true,
		enumerable: true
	};
}
n$1(Tl, "defineCallDescriptor");
function Cl(i, o) {
	const a = Object.keys(o);
	if (a.length === 0) return i;
	function f(l, p) {
		i.call(this, l, p);
	}
	n$1(f, "CustomEvent"), f.prototype = Object.create(i.prototype, { constructor: {
		value: f,
		configurable: true,
		writable: true
	} });
	for (let l = 0; l < a.length; ++l) {
		const p = a[l];
		if (!(p in i.prototype)) {
			const S = typeof Object.getOwnPropertyDescriptor(o, p).value == "function";
			Object.defineProperty(f.prototype, p, S ? Tl(p) : Wi(p));
		}
	}
	return f;
}
n$1(Cl, "defineWrapper");
function qi(i) {
	if (i == null || i === Object.prototype) return ht;
	let o = Dn.get(i);
	return o ?? (o = Cl(qi(Object.getPrototypeOf(i)), i), Dn.set(i, o)), o;
}
n$1(qi, "getWrapper");
function Pl(i, o) {
	return new (qi(Object.getPrototypeOf(o)))(i, o);
}
n$1(Pl, "wrapEvent");
function vl(i) {
	return W(i).immediateStopped;
}
n$1(vl, "isStopped");
function El(i, o) {
	W(i).eventPhase = o;
}
n$1(El, "setEventPhase");
function Al(i, o) {
	W(i).currentTarget = o;
}
n$1(Al, "setCurrentTarget");
function Oi(i, o) {
	W(i).passiveListener = o;
}
n$1(Oi, "setPassiveListener");
var zi = /* @__PURE__ */ new WeakMap();
var Ii = 1;
var Fi = 2;
var wr = 3;
function Rr(i) {
	return i !== null && typeof i == "object";
}
n$1(Rr, "isObject");
function Ot(i) {
	const o = zi.get(i);
	if (o == null) throw new TypeError("'this' is expected an EventTarget object, but got another value.");
	return o;
}
n$1(Ot, "getListeners");
function Bl(i) {
	return {
		get() {
			let a = Ot(this).get(i);
			for (; a != null;) {
				if (a.listenerType === wr) return a.listener;
				a = a.next;
			}
			return null;
		},
		set(o) {
			typeof o != "function" && !Rr(o) && (o = null);
			const a = Ot(this);
			let f = null, l = a.get(i);
			for (; l != null;) l.listenerType === wr ? f !== null ? f.next = l.next : l.next !== null ? a.set(i, l.next) : a.delete(i) : f = l, l = l.next;
			if (o !== null) {
				const p = {
					listener: o,
					listenerType: wr,
					passive: false,
					once: false,
					next: null
				};
				f === null ? a.set(i, p) : f.next = p;
			}
		},
		configurable: true,
		enumerable: true
	};
}
n$1(Bl, "defineEventAttributeDescriptor");
function ji(i, o) {
	Object.defineProperty(i, `on${o}`, Bl(o));
}
n$1(ji, "defineEventAttribute");
function Li(i) {
	function o() {
		Pe.call(this);
	}
	n$1(o, "CustomEventTarget"), o.prototype = Object.create(Pe.prototype, { constructor: {
		value: o,
		configurable: true,
		writable: true
	} });
	for (let a = 0; a < i.length; ++a) ji(o.prototype, i[a]);
	return o;
}
n$1(Li, "defineCustomEventTarget");
function Pe() {
	if (this instanceof Pe) {
		zi.set(this, /* @__PURE__ */ new Map());
		return;
	}
	if (arguments.length === 1 && Array.isArray(arguments[0])) return Li(arguments[0]);
	if (arguments.length > 0) {
		const i = new Array(arguments.length);
		for (let o = 0; o < arguments.length; ++o) i[o] = arguments[o];
		return Li(i);
	}
	throw new TypeError("Cannot call a class as a function");
}
n$1(Pe, "EventTarget"), Pe.prototype = {
	addEventListener(i, o, a) {
		if (o == null) return;
		if (typeof o != "function" && !Rr(o)) throw new TypeError("'listener' should be a function or an object.");
		const f = Ot(this), l = Rr(a), h = (l ? !!a.capture : !!a) ? Ii : Fi, S = {
			listener: o,
			listenerType: h,
			passive: l && !!a.passive,
			once: l && !!a.once,
			next: null
		};
		let v = f.get(i);
		if (v === void 0) {
			f.set(i, S);
			return;
		}
		let w = null;
		for (; v != null;) {
			if (v.listener === o && v.listenerType === h) return;
			w = v, v = v.next;
		}
		w.next = S;
	},
	removeEventListener(i, o, a) {
		if (o == null) return;
		const f = Ot(this), p = (Rr(a) ? !!a.capture : !!a) ? Ii : Fi;
		let h = null, S = f.get(i);
		for (; S != null;) {
			if (S.listener === o && S.listenerType === p) {
				h !== null ? h.next = S.next : S.next !== null ? f.set(i, S.next) : f.delete(i);
				return;
			}
			h = S, S = S.next;
		}
	},
	dispatchEvent(i) {
		if (i == null || typeof i.type != "string") throw new TypeError("\"event.type\" should be a string.");
		const o = Ot(this), a = i.type;
		let f = o.get(a);
		if (f == null) return true;
		const l = Pl(this, i);
		let p = null;
		for (; f != null;) {
			if (f.once ? p !== null ? p.next = f.next : f.next !== null ? o.set(a, f.next) : o.delete(a) : p = f, Oi(l, f.passive ? f.listener : null), typeof f.listener == "function") try {
				f.listener.call(this, l);
			} catch (h) {
				typeof console < "u" && typeof console.error == "function" && console.error(h);
			}
			else f.listenerType !== wr && typeof f.listener.handleEvent == "function" && f.listener.handleEvent(l);
			if (vl(l)) break;
			f = f.next;
		}
		return Oi(l, null), El(l, 0), Al(l, null), !l.defaultPrevented;
	}
}, Object.defineProperty(Pe.prototype, "constructor", {
	value: Pe,
	configurable: true,
	writable: true
});
var Vn = class Vn extends Pe {
	constructor() {
		throw super(), /* @__PURE__ */ new TypeError("AbortSignal cannot be constructed directly");
	}
	get aborted() {
		const o = Tr.get(this);
		if (typeof o != "boolean") throw new TypeError(`Expected 'this' to be an 'AbortSignal' object, but got ${this === null ? "null" : typeof this}`);
		return o;
	}
};
n$1(Vn, "AbortSignal");
var pt = Vn;
ji(pt.prototype, "abort");
function kl() {
	const i = Object.create(pt.prototype);
	return Pe.call(i), Tr.set(i, false), i;
}
n$1(kl, "createAbortSignal");
function Wl(i) {
	Tr.get(i) === false && (Tr.set(i, true), i.dispatchEvent({ type: "abort" }));
}
n$1(Wl, "abortSignal");
var Tr = /* @__PURE__ */ new WeakMap();
Object.defineProperties(pt.prototype, { aborted: { enumerable: true } }), typeof Symbol == "function" && typeof Symbol.toStringTag == "symbol" && Object.defineProperty(pt.prototype, Symbol.toStringTag, {
	configurable: true,
	value: "AbortSignal"
});
var Mn = (gt = class {
	constructor() {
		$i.set(this, kl());
	}
	get signal() {
		return Di(this);
	}
	abort() {
		Wl(Di(this));
	}
}, n$1(gt, "AbortController"), gt);
var $i = /* @__PURE__ */ new WeakMap();
function Di(i) {
	const o = $i.get(i);
	if (o == null) throw new TypeError(`Expected 'this' to be an 'AbortController' object, but got ${i === null ? "null" : typeof i}`);
	return o;
}
n$1(Di, "getSignal"), Object.defineProperties(Mn.prototype, {
	signal: { enumerable: true },
	abort: { enumerable: true }
}), typeof Symbol == "function" && typeof Symbol.toStringTag == "symbol" && Object.defineProperty(Mn.prototype, Symbol.toStringTag, {
	configurable: true,
	value: "AbortController"
});
var ql = Object.defineProperty;
var Ol = n$1((i, o) => ql(i, "name", {
	value: o,
	configurable: true
}), "e");
var Mi = Ai;
Ui();
function Ui() {
	!globalThis.process?.versions?.node && !globalThis.process?.env?.DISABLE_NODE_FETCH_NATIVE_WARN && console.warn("[node-fetch-native] Node.js compatible build of `node-fetch-native` is being used in a non-Node.js environment. Please make sure you are using proper export conditions or report this issue to https://github.com/unjs/node-fetch-native. You can set `process.env.DISABLE_NODE_FETCH_NATIVE_WARN` to disable this warning.");
}
n$1(Ui, "s"), Ol(Ui, "checkNodeEnvironment");
// ../../node_modules/.bun/node-fetch-native@1.6.7/node_modules/node-fetch-native/dist/index.mjs
var o = !!globalThis.process?.env?.FORCE_NODE_FETCH;
var r = !o && globalThis.fetch || Mi;
var n = !o && globalThis.Headers || ye;
var T = !o && globalThis.AbortController || Mn;
// ../../node_modules/.bun/destr@2.0.5/node_modules/destr/dist/index.mjs
var suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
var JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
	if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
		warnKeyDropped(key);
		return;
	}
	return value;
}
function warnKeyDropped(key) {
	console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
	if (typeof value !== "string") return value;
	if (value[0] === "\"" && value[value.length - 1] === "\"" && value.indexOf("\\") === -1) return value.slice(1, -1);
	const _value = value.trim();
	if (_value.length <= 9) switch (_value.toLowerCase()) {
		case "true": return true;
		case "false": return false;
		case "undefined": return;
		case "null": return null;
		case "nan": return NaN;
		case "infinity": return Number.POSITIVE_INFINITY;
		case "-infinity": return Number.NEGATIVE_INFINITY;
	}
	if (!JsonSigRx.test(value)) {
		if (options.strict) throw new SyntaxError("[destr] Invalid JSON");
		return value;
	}
	try {
		if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
			if (options.strict) throw new Error("[destr] Possible prototype pollution");
			return JSON.parse(value, jsonParseTransform);
		}
		return JSON.parse(value);
	} catch (error) {
		if (options.strict) throw error;
		return value;
	}
}
// ../../node_modules/.bun/ufo@1.6.4/node_modules/ufo/dist/index.mjs
var HASH_RE$1 = /#/g;
var AMPERSAND_RE = /&/g;
var SLASH_RE = /\//g;
var EQUAL_RE = /=/g;
var PLUS_RE = /\+/g;
var ENC_CARET_RE = /%5e/gi;
var ENC_BACKTICK_RE = /%60/gi;
var ENC_PIPE_RE$1 = /%7c/gi;
var ENC_SPACE_RE = /%20/gi;
var ENC_SLASH_RE = /%2f/gi;
function encode(text) {
	return encodeURI("" + text).replace(ENC_PIPE_RE$1, "|");
}
function encodeQueryValue(input) {
	return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE$1, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
	return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode(text = "") {
	try {
		return decodeURIComponent("" + text);
	} catch {
		return "" + text;
	}
}
function decodePath(text) {
	return decode(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
	return decode(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
	return decode(text.replace(PLUS_RE, " "));
}
function parseQuery(parametersString = "") {
	const object = /* @__PURE__ */ Object.create(null);
	if (parametersString[0] === "?") parametersString = parametersString.slice(1);
	for (const parameter of parametersString.split("&")) {
		const s = parameter.match(/([^=]+)=?(.*)/) || [];
		if (s.length < 2) continue;
		const key = decodeQueryKey(s[1]);
		if (key === "__proto__" || key === "constructor") continue;
		const value = decodeQueryValue(s[2] || "");
		if (object[key] === void 0) object[key] = value;
		else if (Array.isArray(object[key])) object[key].push(value);
		else object[key] = [object[key], value];
	}
	return object;
}
function encodeQueryItem(key, value) {
	if (typeof value === "number" || typeof value === "boolean") value = String(value);
	if (!value) return encodeQueryKey(key);
	if (Array.isArray(value)) return value.map((_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`).join("&");
	return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
	return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}
var PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
var PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
var PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
var PROTOCOL_SCRIPT_RE = /^[\s\0]*(blob|data|javascript|vbscript):$/i;
var TRAILING_SLASH_RE = /\/$|\/\?|\/#/;
var JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
	if (typeof opts === "boolean") opts = { acceptRelative: opts };
	if (opts.strict) return PROTOCOL_STRICT_REGEX.test(inputString);
	return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function isScriptProtocol(protocol) {
	return !!protocol && PROTOCOL_SCRIPT_RE.test(protocol);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return input.endsWith("/");
	return TRAILING_SLASH_RE.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
	if (!hasTrailingSlash(input, true)) return input || "/";
	let path = input;
	let fragment = "";
	const fragmentIndex = input.indexOf("#");
	if (fragmentIndex !== -1) {
		path = input.slice(0, fragmentIndex);
		fragment = input.slice(fragmentIndex);
	}
	const [s0, ...s] = path.split("?");
	return ((s0.endsWith("/") ? s0.slice(0, -1) : s0) || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return input.endsWith("/") ? input : input + "/";
	if (hasTrailingSlash(input, true)) return input || "/";
	let path = input;
	let fragment = "";
	const fragmentIndex = input.indexOf("#");
	if (fragmentIndex !== -1) {
		path = input.slice(0, fragmentIndex);
		fragment = input.slice(fragmentIndex);
		if (!path) return fragment;
	}
	const [s0, ...s] = path.split("?");
	return s0 + "/" + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function hasLeadingSlash(input = "") {
	return input.startsWith("/");
}
function withLeadingSlash(input = "") {
	return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
	if (isEmptyURL(base) || hasProtocol(input)) return input;
	const _base = withoutTrailingSlash(base);
	if (input.startsWith(_base)) {
		const nextChar = input[_base.length];
		if (!nextChar || nextChar === "/" || nextChar === "?") return input;
	}
	return joinURL(_base, input);
}
function withQuery(input, query) {
	const parsed = parseURL(input);
	parsed.search = stringifyQuery({
		...parseQuery(parsed.search),
		...query
	});
	return stringifyParsedURL(parsed);
}
function isEmptyURL(url) {
	return !url || url === "/";
}
function isNonEmptyURL(url) {
	return url && url !== "/";
}
function joinURL(base, ...input) {
	let url = base || "";
	for (const segment of input.filter((url2) => isNonEmptyURL(url2))) if (url) {
		const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
		url = withTrailingSlash(url) + _segment;
	} else url = segment;
	return url;
}
function isEqual(a, b, options = {}) {
	if (!options.trailingSlash) {
		a = withTrailingSlash(a);
		b = withTrailingSlash(b);
	}
	if (!options.leadingSlash) {
		a = withLeadingSlash(a);
		b = withLeadingSlash(b);
	}
	if (!options.encoding) {
		a = decode(a);
		b = decode(b);
	}
	return a === b;
}
var protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
	const _specialProtoMatch = input.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
	if (_specialProtoMatch) {
		const [, _proto, _pathname = ""] = _specialProtoMatch;
		return {
			protocol: _proto.toLowerCase(),
			pathname: _pathname,
			href: _proto + _pathname,
			auth: "",
			host: "",
			search: "",
			hash: ""
		};
	}
	if (!hasProtocol(input, { acceptRelative: true })) return parsePath(input);
	const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
	let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
	if (protocol === "file:") path = path.replace(/\/(?=[A-Za-z]:)/, "");
	const { pathname, search, hash } = parsePath(path);
	return {
		protocol: protocol.toLowerCase(),
		auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
		host,
		pathname,
		search,
		hash,
		[protocolRelative]: !protocol
	};
}
function parsePath(input = "") {
	const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
	return {
		pathname,
		search,
		hash
	};
}
function stringifyParsedURL(parsed) {
	const pathname = parsed.pathname || "";
	const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
	const hash = parsed.hash || "";
	const auth = parsed.auth ? parsed.auth + "@" : "";
	const host = parsed.host || "";
	return (parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "") + auth + host + pathname + search + hash;
}
// ../../node_modules/.bun/ofetch@1.5.1/node_modules/ofetch/dist/shared/ofetch.CWycOUEr.mjs
var FetchError = class extends Error {
	constructor(message, opts) {
		super(message, opts);
		this.name = "FetchError";
		if (opts?.cause && !this.cause) this.cause = opts.cause;
	}
};
function createFetchError(ctx) {
	const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
	const method = ctx.request?.method || ctx.options?.method || "GET";
	const url = ctx.request?.url || String(ctx.request) || "/";
	const fetchError = new FetchError(`${`[${method}] ${JSON.stringify(url)}`}: ${ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>"}${errorMessage ? ` ${errorMessage}` : ""}`, ctx.error ? { cause: ctx.error } : void 0);
	for (const key of [
		"request",
		"options",
		"response"
	]) Object.defineProperty(fetchError, key, { get() {
		return ctx[key];
	} });
	for (const [key, refKey] of [
		["data", "_data"],
		["status", "status"],
		["statusCode", "status"],
		["statusText", "statusText"],
		["statusMessage", "statusText"]
	]) Object.defineProperty(fetchError, key, { get() {
		return ctx.response && ctx.response[refKey];
	} });
	return fetchError;
}
var payloadMethods = new Set(Object.freeze([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]));
function isPayloadMethod(method = "GET") {
	return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
	if (value === void 0) return false;
	const t = typeof value;
	if (t === "string" || t === "number" || t === "boolean" || t === null) return true;
	if (t !== "object") return false;
	if (Array.isArray(value)) return true;
	if (value.buffer) return false;
	if (value instanceof FormData || value instanceof URLSearchParams) return false;
	return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
var textTypes = /* @__PURE__ */ new Set([
	"image/svg",
	"application/xml",
	"application/xhtml",
	"application/html"
]);
var JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
	if (!_contentType) return "json";
	const contentType = _contentType.split(";").shift() || "";
	if (JSON_RE.test(contentType)) return "json";
	if (contentType === "text/event-stream") return "stream";
	if (textTypes.has(contentType) || contentType.startsWith("text/")) return "text";
	return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
	const headers = mergeHeaders(input?.headers ?? request?.headers, defaults?.headers, Headers);
	let query;
	if (defaults?.query || defaults?.params || input?.params || input?.query) query = {
		...defaults?.params,
		...defaults?.query,
		...input?.params,
		...input?.query
	};
	return {
		...defaults,
		...input,
		query,
		params: query,
		headers
	};
}
function mergeHeaders(input, defaults, Headers) {
	if (!defaults) return new Headers(input);
	const headers = new Headers(defaults);
	if (input) for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) headers.set(key, value);
	return headers;
}
async function callHooks$1(context, hooks) {
	if (hooks) {
		if (Array.isArray(hooks)) for (const hook of hooks) await hook(context);
		else await hooks(context);
	}
}
var retryStatusCodes = /* @__PURE__ */ new Set([
	408,
	409,
	425,
	429,
	500,
	502,
	503,
	504
]);
var nullBodyResponses = /* @__PURE__ */ new Set([
	101,
	204,
	205,
	304
]);
function createFetch(globalOptions = {}) {
	const { fetch = globalThis.fetch, Headers = globalThis.Headers, AbortController = globalThis.AbortController } = globalOptions;
	async function onError(context) {
		const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
		if (context.options.retry !== false && !isAbort) {
			let retries;
			if (typeof context.options.retry === "number") retries = context.options.retry;
			else retries = isPayloadMethod(context.options.method) ? 0 : 1;
			const responseCode = context.response && context.response.status || 500;
			if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
				const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
				if (retryDelay > 0) await new Promise((resolve) => setTimeout(resolve, retryDelay));
				return $fetchRaw(context.request, {
					...context.options,
					retry: retries - 1
				});
			}
		}
		const error = createFetchError(context);
		if (Error.captureStackTrace) Error.captureStackTrace(error, $fetchRaw);
		throw error;
	}
	const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
		const context = {
			request: _request,
			options: resolveFetchOptions(_request, _options, globalOptions.defaults, Headers),
			response: void 0,
			error: void 0
		};
		if (context.options.method) context.options.method = context.options.method.toUpperCase();
		if (context.options.onRequest) {
			await callHooks$1(context, context.options.onRequest);
			if (!(context.options.headers instanceof Headers)) context.options.headers = new Headers(context.options.headers || {});
		}
		if (typeof context.request === "string") {
			if (context.options.baseURL) context.request = withBase(context.request, context.options.baseURL);
			if (context.options.query) {
				context.request = withQuery(context.request, context.options.query);
				delete context.options.query;
			}
			if ("query" in context.options) delete context.options.query;
			if ("params" in context.options) delete context.options.params;
		}
		if (context.options.body && isPayloadMethod(context.options.method)) {
			if (isJSONSerializable(context.options.body)) {
				const contentType = context.options.headers.get("content-type");
				if (typeof context.options.body !== "string") context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(context.options.body).toString() : JSON.stringify(context.options.body);
				if (!contentType) context.options.headers.set("content-type", "application/json");
				if (!context.options.headers.has("accept")) context.options.headers.set("accept", "application/json");
			} else if ("pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || typeof context.options.body.pipe === "function") {
				if (!("duplex" in context.options)) context.options.duplex = "half";
			}
		}
		let abortTimeout;
		if (!context.options.signal && context.options.timeout) {
			const controller = new AbortController();
			abortTimeout = setTimeout(() => {
				const error = /* @__PURE__ */ new Error("[TimeoutError]: The operation was aborted due to timeout");
				error.name = "TimeoutError";
				error.code = 23;
				controller.abort(error);
			}, context.options.timeout);
			context.options.signal = controller.signal;
		}
		try {
			context.response = await fetch(context.request, context.options);
		} catch (error) {
			context.error = error;
			if (context.options.onRequestError) await callHooks$1(context, context.options.onRequestError);
			return await onError(context);
		} finally {
			if (abortTimeout) clearTimeout(abortTimeout);
		}
		if ((context.response.body || context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD") {
			const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
			switch (responseType) {
				case "json": {
					const data = await context.response.text();
					const parseFunction = context.options.parseResponse || destr;
					context.response._data = parseFunction(data);
					break;
				}
				case "stream":
					context.response._data = context.response.body || context.response._bodyInit;
					break;
				default: context.response._data = await context.response[responseType]();
			}
		}
		if (context.options.onResponse) await callHooks$1(context, context.options.onResponse);
		if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
			if (context.options.onResponseError) await callHooks$1(context, context.options.onResponseError);
			return await onError(context);
		}
		return context.response;
	};
	const $fetch = async function $fetch2(request, options) {
		return (await $fetchRaw(request, options))._data;
	};
	$fetch.raw = $fetchRaw;
	$fetch.native = (...args) => fetch(...args);
	$fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
		...globalOptions,
		...customGlobalOptions,
		defaults: {
			...globalOptions.defaults,
			...customGlobalOptions.defaults,
			...defaultOptions
		}
	});
	return $fetch;
}
// ../../node_modules/.bun/ofetch@1.5.1/node_modules/ofetch/dist/node.mjs
function createNodeFetch() {
	if (!JSON.parse(process.env.FETCH_KEEP_ALIVE || "false")) return r;
	const agentOptions = { keepAlive: true };
	const httpAgent = new Bt.Agent(agentOptions);
	const httpsAgent = new zs.Agent(agentOptions);
	const nodeFetchOptions = { agent(parsedURL) {
		return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
	} };
	return function nodeFetchWithKeepAlive(input, init) {
		return r(input, {
			...nodeFetchOptions,
			...init
		});
	};
}
var $fetch$1 = createFetch({
	fetch: globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch(),
	Headers: globalThis.Headers || n,
	AbortController: globalThis.AbortController || T
});
// virtual:nuxt:%23build%2Ffetch.server.mjs
if (!globalThis.$fetch) globalThis.$fetch = $fetch$1.create({ baseURL: baseURL() });
// virtual:nuxt:%23build%2Fglobal-polyfills.mjs
if (!("global" in globalThis)) globalThis.global = globalThis;
// ../../node_modules/.bun/hookable@6.1.2/node_modules/hookable/dist/index.mjs
function flatHooks(configHooks, hooks = {}, parentName) {
	for (const key in configHooks) {
		const subHook = configHooks[key];
		const name = parentName ? `${parentName}:${key}` : key;
		if (typeof subHook === "object" && subHook !== null) flatHooks(subHook, hooks, name);
		else if (typeof subHook === "function") hooks[name] = subHook;
	}
	return hooks;
}
var createTask = /* @__PURE__ */ (() => {
	if (console.createTask) return console.createTask;
	const defaultTask = { run: (fn) => fn() };
	return () => defaultTask;
})();
function callHooks(hooks, args, startIndex, task) {
	for (let i = startIndex; i < hooks.length; i += 1) try {
		const result = task ? task.run(() => hooks[i](...args)) : hooks[i](...args);
		if (result && typeof result.then === "function") return Promise.resolve(result).then(() => callHooks(hooks, args, i + 1, task));
	} catch (error) {
		return Promise.reject(error);
	}
}
function serialTaskCaller(hooks, args, name) {
	if (hooks.length > 0) return callHooks(hooks, args, 0, createTask(name));
}
function parallelTaskCaller(hooks, args, name) {
	if (hooks.length > 0) {
		const task = createTask(name);
		return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
	}
}
function callEachWith(callbacks, arg0) {
	for (const callback of [...callbacks]) callback(arg0);
}
var Hookable = class {
	_hooks;
	_before;
	_after;
	_deprecatedHooks;
	_deprecatedMessages;
	constructor() {
		this._hooks = {};
		this._before = void 0;
		this._after = void 0;
		this._deprecatedMessages = void 0;
		this._deprecatedHooks = {};
		this.hook = this.hook.bind(this);
		this.callHook = this.callHook.bind(this);
		this.callHookWith = this.callHookWith.bind(this);
	}
	hook(name, function_, options = {}) {
		if (!name || typeof function_ !== "function") return () => {};
		const originalName = name;
		let dep;
		while (this._deprecatedHooks[name]) {
			dep = this._deprecatedHooks[name];
			name = dep.to;
		}
		if (dep && !options.allowDeprecated) {
			let message = dep.message;
			if (!message) message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
			if (!this._deprecatedMessages) this._deprecatedMessages = /* @__PURE__ */ new Set();
			if (!this._deprecatedMessages.has(message)) {
				console.warn(message);
				this._deprecatedMessages.add(message);
			}
		}
		if (!function_.name) try {
			Object.defineProperty(function_, "name", {
				get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
				configurable: true
			});
		} catch {}
		this._hooks[name] = this._hooks[name] || [];
		this._hooks[name].push(function_);
		return () => {
			if (function_) {
				this.removeHook(name, function_);
				function_ = void 0;
			}
		};
	}
	hookOnce(name, function_) {
		let _unreg;
		let _function = (...arguments_) => {
			if (typeof _unreg === "function") _unreg();
			_unreg = void 0;
			_function = void 0;
			return function_(...arguments_);
		};
		_unreg = this.hook(name, _function);
		return _unreg;
	}
	removeHook(name, function_) {
		const hooks = this._hooks[name];
		if (hooks) {
			const index = hooks.indexOf(function_);
			if (index !== -1) hooks.splice(index, 1);
			if (hooks.length === 0) this._hooks[name] = void 0;
		}
	}
	clearHook(name) {
		this._hooks[name] = void 0;
	}
	deprecateHook(name, deprecated) {
		this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
		const _hooks = this._hooks[name] || [];
		this._hooks[name] = void 0;
		for (const hook of _hooks) this.hook(name, hook);
	}
	deprecateHooks(deprecatedHooks) {
		for (const name in deprecatedHooks) this.deprecateHook(name, deprecatedHooks[name]);
	}
	addHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		const removeFns = Object.keys(hooks).map((key) => this.hook(key, hooks[key]));
		return () => {
			for (const unreg of removeFns) unreg();
			removeFns.length = 0;
		};
	}
	removeHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		for (const key in hooks) this.removeHook(key, hooks[key]);
	}
	removeAllHooks() {
		this._hooks = {};
	}
	callHook(name, ...args) {
		return this.callHookWith(serialTaskCaller, name, args);
	}
	callHookParallel(name, ...args) {
		return this.callHookWith(parallelTaskCaller, name, args);
	}
	callHookWith(caller, name, args) {
		const event = this._before || this._after ? {
			name,
			args,
			context: {}
		} : void 0;
		if (this._before) callEachWith(this._before, event);
		const result = caller(this._hooks[name] ? [...this._hooks[name]] : [], args, name);
		if (result instanceof Promise) return result.finally(() => {
			if (this._after && event) callEachWith(this._after, event);
		});
		if (this._after && event) callEachWith(this._after, event);
		return result;
	}
	beforeEach(function_) {
		this._before = this._before || [];
		this._before.push(function_);
		return () => {
			if (this._before !== void 0) {
				const index = this._before.indexOf(function_);
				if (index !== -1) this._before.splice(index, 1);
			}
		};
	}
	afterEach(function_) {
		this._after = this._after || [];
		this._after.push(function_);
		return () => {
			if (this._after !== void 0) {
				const index = this._after.indexOf(function_);
				if (index !== -1) this._after.splice(index, 1);
			}
		};
	}
};
function createHooks() {
	return new Hookable();
}
// ../../node_modules/.bun/unctx@3.0.1+0161433aa4861d40/node_modules/unctx/dist/index.mjs
function _getAsyncLocalStorage() {
	return globalThis.AsyncLocalStorage || globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage;
}
var _WeakRef = globalThis.WeakRef || class StrongRef {
	#value;
	constructor(value) {
		this.#value = value;
	}
	deref() {
		return this.#value;
	}
};
function createContext(opts = {}) {
	let currentInstance;
	let isSingleton = false;
	const checkConflict = (instance) => {
		if (currentInstance && currentInstance !== instance) throw new Error("Context conflict");
	};
	let als;
	if (opts.asyncContext) {
		const _AsyncLocalStorage = opts.AsyncLocalStorage || _getAsyncLocalStorage();
		if (_AsyncLocalStorage) als = new _AsyncLocalStorage();
		else console.warn("[unctx] `AsyncLocalStorage` is not provided.");
	}
	const _wrapInstance = (instance) => als && instance !== null && typeof instance === "object" ? { __unctx_weak: new _WeakRef(instance) } : instance;
	const _unwrapInstance = (store) => store && store.__unctx_weak ? store.__unctx_weak.deref() : store;
	const _getCurrentInstance = () => {
		if (als) {
			const store = als.getStore();
			if (store !== void 0) return _unwrapInstance(store);
		}
		return currentInstance;
	};
	return {
		use: () => {
			const _instance = _getCurrentInstance();
			if (_instance === void 0) throw new Error("Context is not available");
			return _instance;
		},
		tryUse: () => {
			return _getCurrentInstance() ?? null;
		},
		set: (instance, replace) => {
			if (!replace) checkConflict(instance);
			currentInstance = instance;
			isSingleton = true;
		},
		unset: () => {
			currentInstance = void 0;
			isSingleton = false;
		},
		call: (instance, callback) => {
			checkConflict(instance);
			currentInstance = instance;
			try {
				return als ? als.run(_wrapInstance(instance), callback) : callback();
			} finally {
				if (!isSingleton) currentInstance = void 0;
			}
		},
		async callAsync(instance, callback) {
			currentInstance = instance;
			const onRestore = () => {
				currentInstance = instance;
			};
			const onLeave = () => currentInstance === instance ? onRestore : void 0;
			asyncHandlers.add(onLeave);
			try {
				const r = als ? als.run(_wrapInstance(instance), callback) : callback();
				if (!isSingleton) currentInstance = void 0;
				return await r;
			} finally {
				asyncHandlers.delete(onLeave);
			}
		}
	};
}
function createNamespace(defaultOpts = {}) {
	const contexts = {};
	return { get(key, opts = {}) {
		if (!contexts[key]) contexts[key] = createContext({
			...defaultOpts,
			...opts
		});
		return contexts[key];
	} };
}
var _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
var globalKey = "__unctx__";
var defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
var getContext$1 = (key, opts = {}) => defaultNamespace.get(key, opts);
var asyncHandlersKey = "__unctx_async_handlers__";
var asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/internal/context.js
globalThis.__nuxt_app_ctx__ ||= {};
function getContext(key, opts) {
	return getContext$1(key, opts);
}
var captureStackTrace = Error.captureStackTrace;
var Diagnostic = class Diagnostic extends Error {
	/**
	* Alias for {@link Error.message}: the reason this diagnostic was raised.
	*/
	get why() {
		return this.message;
	}
	/**
	* @param init        structured initializer; `why` is required
	* @param captureFrom V8 stack-cutoff frame. Defaults to {@link Diagnostic}
	* so the top of the trace is the `new Diagnostic(...)` call site.
	* `defineDiagnostics` passes its action method to strip its own frames too.
	* Ignored on engines without `Error.captureStackTrace`.
	*/
	constructor(init, captureFrom = Diagnostic) {
		super(init.why, { cause: init.cause });
		this.code = this.name = init.code;
		this.docs = init.docs;
		this.fix = init.fix;
		this.sources = init.sources;
		this.data = init.data;
		captureStackTrace?.(this, captureFrom);
	}
	/**
	* Converts the diagnostic into a serializable structured object.
	*/
	toJSON() {
		return {
			name: this.name,
			why: this.why,
			fix: this.fix,
			docs: this.docs,
			sources: this.sources,
			cause: this.cause,
			data: this.data,
			stack: this.stack
		};
	}
};
/**
* Resolves the docs URL for a code from a `docsBase` (string template or
* resolver function). Shared by {@link defineDiagnostics} and
* {@link defineProdDiagnostics}. Per-code `docs` overrides are handled by the
* caller; this only covers the `docsBase`-derived case.
*
* @internal
*/
function deriveDocs(docsBase, code) {
	return typeof docsBase === "string" ? `${docsBase}/${code.toLowerCase()}` : docsBase?.(code);
}
/**
* Runtime of {@link Diagnostics.is}: matches diagnostics tagged with `id`.
*
* @internal
*/
var createRegistryIs = (id) => (error) => error instanceof Diagnostic && id in error;
/**
* Production counterpart to {@link defineDiagnostics}. Returns a `Proxy` that
* builds a minimal {@link Diagnostic} for any accessed code: the code becomes
* the instance `name`, `docs` is derived from `docsBase`, and `why` points to
* the docs URL when one exists (empty otherwise, so the thrown header is just
* the code). It carries no catalog text or data, so it stays tiny in a bundle.
*
* The strip plugin (`@nostics/unplugin`) can rewrite a `defineDiagnostics()`
* call into a `"production" === 'production'` ternary that selects this
* factory in production, dropping every `why`/`fix` string from the bundle.
*
* @example
* ```ts
* const diagnostics = defineProdDiagnostics({ docsBase: 'https://docs.example.com' })
* throw diagnostics.NUXT_B2011() // NUXT_B2011: https://docs.example.com/nuxt_b2011
* ```
*/
/* @__NO_SIDE_EFFECTS__ */
function defineProdDiagnostics(options = {}) {
	const { docsBase, reporters = [] } = options;
	const id = Symbol();
	const is = createRegistryIs(id);
	const target = Object.defineProperty({}, "is", { value: is });
	return new Proxy(target, { get(_target, code) {
		if (typeof code !== "string" || code === "toJSON") return void 0;
		if (code === "is") return is;
		const handle = (params = {}, reporterOptions = {}) => {
			const docs = deriveDocs(docsBase, code);
			const diagnostic = new Diagnostic({
				code,
				why: docs ?? "",
				docs,
				cause: params.cause,
				sources: params.sources
			}, handle);
			diagnostic[id] = 1;
			for (const reporter of reporters) reporter(diagnostic, reporterOptions);
			return diagnostic;
		};
		handle.is = (err) => is(err) && err.code === code;
		return handle;
	} });
}
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/diagnostics/_shared.js
/**
* Shared configuration for the runtime (E<N>xxx) diagnostics catalogs.
*
* Catalogs are split by domain and imported directly where used (no barrel),
* so the browser bundle only pulls in the codes a module references. Pair the
* pure-call annotations on each `defineDiagnostics()` with dev-guarded,
* statement-level report calls so report-only diagnostics strip from production.
*
* Codes are stable, fully-qualified `NUXT_E<NNNN>` identifiers. Codes with a
* dedicated docs page resolve a `see:` URL via {@link docsBase}; the rest opt
* out with `docs: false`.
*/
function docsBase(code) {
	return `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
}
var prodReporter = (diagnostic) => {
	console.error(`[${diagnostic.name}]`);
};
var prodReporters = [prodReporter];
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/diagnostics/core.js
/**
* E1xxx
* Core / Nuxt-instance / lifecycle runtime diagnostics.
*/
var appDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/utils.js
var PROBE_ORIGIN_A = "https://a.invalid";
var PROBE_ORIGIN_B = "http://b.invalid";
var PROBE_BASE_A = `${PROBE_ORIGIN_A}/probe/`;
var PROBE_BASE_B = `${PROBE_ORIGIN_B}/probe/`;
function parseAnchorURL(value, base = PROBE_BASE_A) {
	try {
		return new URL(value, base);
	} catch {
		return null;
	}
}
function resolvesWithoutBase(value) {
	const a = parseAnchorURL(value);
	const b = parseAnchorURL(value, PROBE_BASE_B);
	return !!a && !!b && (a.origin !== PROBE_ORIGIN_A || b.origin !== PROBE_ORIGIN_B);
}
/** Whether a URL string is a path rooted at the current origin, so carries no protocol. */
function isRootedPath(value) {
	if (value[0] !== "/" || value[1] === "/" || value[1] === "\\") return false;
	return value[1] !== "	" && value[1] !== "\n" && value[1] !== "\r" || !resolvesWithoutBase(value);
}
/** Whether a URL string carries its own protocol or authority. */
function isAbsoluteHref(value) {
	return !!value && !isRootedPath(value) && resolvesWithoutBase(value);
}
/** The script-capable protocol a URL string would navigate to, or `null` when it is safe. */
function getScriptProtocol(value) {
	if (!value || isRootedPath(value)) return null;
	let resolved = parseAnchorURL(value.replace(/[\u0000-\u001F\u007F\s]+/g, ""));
	while (resolved?.protocol === "view-source:") resolved = parseAnchorURL(resolved.pathname);
	if (!resolved) return "";
	return isScriptProtocol(resolved.protocol) ? resolved.protocol : null;
}
/** Returns the value unchanged when safe to use as an anchor `href`, or `null`. */
function sanitizeAnchorHref(value) {
	return getScriptProtocol(value) === null ? value : null;
}
// virtual:nuxt:%23build%2Fnuxt.config.mjs
var nuxtLinkDefaults = {
	"componentName": "NuxtLink"};
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/nuxt.js
function getNuxtAppCtx(id = "nuxt-app") {
	return getContext(id, { asyncContext: false });
}
var NuxtPluginIndicator = "__nuxt_plugin";
/** @since 3.0.0 */
function createNuxtApp(options) {
	let hydratingCount = 0;
	const nuxtApp = {
		_id: options.id || "nuxt-app",
		_scope: effectScope(),
		provide: void 0,
		versions: {
			get nuxt() {
				return "4.7.1";
			},
			get vue() {
				return nuxtApp.vueApp.version;
			}
		},
		payload: shallowReactive({
			...options.ssrContext?.payload || {},
			data: shallowReactive({}),
			state: reactive({}),
			once: /* @__PURE__ */ new Set(),
			_errors: shallowReactive({})
		}),
		static: { data: {} },
		runWithContext(fn) {
			if (nuxtApp._scope.active && !getCurrentScope()) return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
			return callWithNuxt(nuxtApp, fn);
		},
		isHydrating: false,
		deferHydration() {
			if (!nuxtApp.isHydrating) return () => {};
			hydratingCount++;
			let called = false;
			return () => {
				if (called) return;
				called = true;
				hydratingCount--;
				if (hydratingCount === 0) {
					nuxtApp.isHydrating = false;
					return nuxtApp.callHook("app:suspense:resolve");
				}
			};
		},
		_asyncDataPromises: Object.create(null),
		_asyncData: shallowReactive(Object.create(null)),
		_state: shallowReactive({}),
		_payloadRevivers: {},
		...options
	};
	nuxtApp.payload.serverRendered = true;
	if (nuxtApp.ssrContext) {
		nuxtApp.payload.path = nuxtApp.ssrContext.url;
		nuxtApp.ssrContext.nuxt = nuxtApp;
		nuxtApp.ssrContext.payload = nuxtApp.payload;
		nuxtApp.ssrContext.config = {
			public: nuxtApp.ssrContext.runtimeConfig.public,
			app: nuxtApp.ssrContext.runtimeConfig.app
		};
	}
	nuxtApp.hooks = createHooks();
	nuxtApp.hook = nuxtApp.hooks.hook;
	{
		const runHooks = async (hooks, args) => {
			for (const hook of hooks) await nuxtApp.runWithContext(() => hook(...args));
		};
		const contextCaller = runHooks;
		nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, args);
	}
	nuxtApp.callHook = nuxtApp.hooks.callHook;
	nuxtApp.provide = (name, value) => {
		const $name = "$" + name;
		defineGetter(nuxtApp, $name, value);
		defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
	};
	defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
	defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
	const runtimeConfig = options.ssrContext.runtimeConfig;
	nuxtApp.provide("config", runtimeConfig);
	return nuxtApp;
}
/** @since 3.0.0 */
async function applyPlugin(nuxtApp, plugin) {
	if (typeof plugin === "function") {
		const run = () => nuxtApp.runWithContext(() => plugin(nuxtApp));
		const { provide } = await run() || {};
		if (provide && typeof provide === "object") for (const key in provide) nuxtApp.provide(key, provide[key]);
	}
}
/** @since 3.0.0 */
async function applyPlugins(nuxtApp, plugins) {
	let error;
	for (const plugin of plugins) try {
		await applyPlugin(nuxtApp, plugin);
	} catch (e) {
		if (!nuxtApp.payload.error) throw e;
		error ||= e;
	}
	if (error) throw nuxtApp.payload.error || error;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtPlugin(plugin) {
	if (typeof plugin === "function") return plugin;
	const _name = plugin._name || plugin.name;
	delete plugin.name;
	return Object.assign(plugin.setup || (() => {}), plugin, {
		[NuxtPluginIndicator]: true,
		_name
	});
}
/**
* Ensures that the setup function passed in has access to the Nuxt instance via `useNuxtApp`.
* @param nuxt A Nuxt instance
* @param setup The function to call
* @since 3.0.0
*/
function callWithNuxt(nuxt, setup, args) {
	const fn = () => setup();
	const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
	return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
}
function tryUseNuxtApp(id) {
	let nuxtAppInstance;
	if (hasInjectionContext()) nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
	nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
	return nuxtAppInstance || null;
}
function useNuxtApp(id) {
	const nuxtAppInstance = tryUseNuxtApp(id);
	if (!nuxtAppInstance) throw appDiagnostics.NUXT_E1001();
	return nuxtAppInstance;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function useRuntimeConfig(_event) {
	return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
	Object.defineProperty(obj, key, { get: () => val });
}
// ../../node_modules/.bun/h3@1.15.11/node_modules/h3/dist/index.mjs
function hasProp(obj, prop) {
	try {
		return prop in obj;
	} catch {
		return false;
	}
}
var H3Error = class extends Error {
	static __h3_error__ = true;
	statusCode = 500;
	fatal = false;
	unhandled = false;
	statusMessage;
	data;
	cause;
	constructor(message, opts = {}) {
		super(message, opts);
		if (opts.cause && !this.cause) this.cause = opts.cause;
	}
	toJSON() {
		const obj = {
			message: this.message,
			statusCode: sanitizeStatusCode(this.statusCode, 500)
		};
		if (this.statusMessage) obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
		if (this.data !== void 0) obj.data = this.data;
		return obj;
	}
};
function createError$1(input) {
	if (typeof input === "string") return new H3Error(input);
	if (isError(input)) return input;
	const err = new H3Error(input.message ?? input.statusMessage ?? "", { cause: input.cause || input });
	if (hasProp(input, "stack")) try {
		Object.defineProperty(err, "stack", { get() {
			return input.stack;
		} });
	} catch {
		try {
			err.stack = input.stack;
		} catch {}
	}
	if (input.data) err.data = input.data;
	if (input.statusCode) err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
	else if (input.status) err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
	if (input.statusMessage) err.statusMessage = input.statusMessage;
	else if (input.statusText) err.statusMessage = input.statusText;
	if (err.statusMessage) {
		const originalMessage = err.statusMessage;
		if (sanitizeStatusMessage(err.statusMessage) !== originalMessage) console.warn("[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default.");
	}
	if (input.fatal !== void 0) err.fatal = input.fatal;
	if (input.unhandled !== void 0) err.unhandled = input.unhandled;
	return err;
}
function isError(input) {
	return input?.constructor?.__h3_error__ === true;
}
var DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
	return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
	if (!statusCode) return defaultStatusCode;
	if (typeof statusCode === "string") statusCode = Number.parseInt(statusCode, 10);
	if (statusCode < 100 || statusCode > 999) return defaultStatusCode;
	return statusCode;
}
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/components/injections.js
var PageRouteSymbol = Symbol("route");
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/error.js
var NUXT_ERROR_SIGNATURE = "__nuxt_error";
/** @since 3.0.0 */
var isNuxtError = (error) => !!error && typeof error === "object" && "__nuxt_error" in error;
/** @since 3.0.0 */
var createError = (error) => {
	if (isNuxtError(error)) return error;
	if (typeof error !== "string" && error?.statusText) error.message ??= error.statusText;
	const nuxtError = createError$1(error ?? {});
	Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
		value: true,
		configurable: false,
		writable: false
	});
	if (typeof nuxtError.status !== "number") {
		Object.defineProperty(nuxtError, "status", {
			get: () => nuxtError.statusCode,
			configurable: true
		});
		Object.defineProperty(nuxtError, "statusText", {
			get: () => nuxtError.statusMessage,
			configurable: true
		});
	}
	return nuxtError;
};
/** An error raised deliberately with an HTTP status, as h3 recognises one. */
function isHTTPError(value) {
	return value instanceof Error && value.constructor?.__h3_error__ === true;
}
/**
* Wrap whatever the app threw. Anything other than an HTTP error is marked `unhandled`,
* which keeps its message and `data` out of the response and the payload. In development
* the thrown value and where the app was are remembered for the error report.
*
* @internal
*/
function createErrorFromThrown(thrown, context) {
	const error = createError(thrown);
	if (error !== thrown && !isHTTPError(thrown)) error.unhandled = true;
	return error;
}
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/diagnostics/navigation.js
/**
* E2xxx
* Navigation / routing / middleware runtime diagnostics.
*/
var navigationDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/composables/router.js
/** @since 3.0.0 */
var useRouter = (() => {
	return useNuxtApp()?.$router;
});
/**
* Whether the current effect scope is (a descendant of) the component instance's scope.
* A detached scope (e.g. `createSharedComposable`) outlives the component, so the
* per-page route injected there would freeze after navigation (#18903).
*/
function getParentScope(scope) {
	const internal = scope;
	return internal.parent ?? internal.subs?.sub;
}
function isScopeWithinInstance(instance) {
	const instanceScope = instance.scope;
	let scope = getCurrentScope();
	while (scope) {
		if (scope === instanceScope) return true;
		scope = getParentScope(scope);
	}
	return false;
}
/** @since 3.0.0 */
var useRoute = (() => {
	if (hasInjectionContext()) {
		const instance = getCurrentInstance();
		if (!instance || isScopeWithinInstance(instance)) return inject(PageRouteSymbol, useNuxtApp()._route);
	}
	return useNuxtApp()._route;
});
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtRouteMiddleware(middleware) {
	return middleware;
}
/** @since 3.0.0 */
var isProcessingMiddleware = () => {
	try {
		if (useNuxtApp()._processingMiddleware) return true;
	} catch {
		return false;
	}
	return false;
};
var HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
var HTML_ATTR_ENCODE_MAP = {
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&#x27;",
	"<": "&lt;",
	">": "&gt;"
};
function encodeForHtmlAttr(value) {
	return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
function navigateTo(to, options) {
	to ||= "/";
	const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
	if (options?.open) {
		const protocol = getScriptProtocol(toPath);
		if (protocol !== null) throw navigationDiagnostics.NUXT_E2002({
			toPath,
			protocol
		});
		return Promise.resolve();
	}
	const isExternalHost = isAbsoluteHref(toPath);
	const isExternal = options?.external || isExternalHost;
	if (isExternal) {
		if (!options?.external) throw navigationDiagnostics.NUXT_E2001({ toPath });
		const protocol = getScriptProtocol(toPath);
		if (protocol !== null) throw navigationDiagnostics.NUXT_E2002({
			toPath,
			protocol
		});
	}
	const inMiddleware = isProcessingMiddleware();
	const router = useRouter();
	const nuxtApp = useNuxtApp();
	if (nuxtApp.ssrContext) {
		const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
		let location = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
		const redirect = async function(response) {
			const encodedHeader = encodeURL(location, isExternalHost);
			const encodedLoc = encodeForHtmlAttr(encodedHeader);
			nuxtApp.ssrContext["~renderResponse"] = {
				statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
				body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
				headers: { location: encodedHeader }
			};
			await nuxtApp.callHook("app:redirected");
			return response;
		};
		if (!isExternal && inMiddleware) {
			let expectedPath = fullPath;
			if (typeof to === "string" && toPath.includes("?")) {
				const target = router.resolve(to);
				expectedPath = router.resolve({
					path: target.path,
					query: target.query,
					hash: target.hash
				}).fullPath || "/";
				location = joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, expectedPath);
			}
			router.afterEach((final) => final.fullPath === expectedPath ? redirect(false) : void 0);
			return to;
		}
		return redirect(!inMiddleware ? void 0 : false);
	}
	if (isExternal) {
		nuxtApp._cookieWriters?.forEach((write) => write());
		(void 0).addEventListener("pagehide", (event) => {
			if (!event.persisted) nuxtApp._scope.stop();
		}, { once: true });
		if (options?.replace) (void 0).replace(toPath);
		else (void 0).href = toPath;
		if (inMiddleware) {
			if (!nuxtApp.isHydrating) return false;
			return new Promise(() => {});
		}
		return Promise.resolve();
	}
	const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
	return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
}
/**
* @internal
*/
function resolveRouteObject(to) {
	const parsed = parseURL(to.path || "");
	const search = stringifyQuery({
		...parsed.search && parseQuery(parsed.search),
		...to.query
	});
	parsed.search = search && "?" + search;
	return stringifyParsedURL(parsed) + (to.hash || "");
}
/**
* @internal
*/
function encodeURL(location, isExternalHost = false) {
	const url = new URL(location, "http://localhost");
	if (!isExternalHost) return url.pathname.replace(/^\/{2,}/, "/") + url.search + url.hash;
	if (location.startsWith("//")) return url.toString().replace(url.protocol, "");
	return url.toString();
}
/**
* Encode the pathname of a route location string. Ensures decoded paths like
* `/café` are percent-encoded to match vue-router's encoded route records.
* Already-encoded paths are not double-encoded.
* @internal
*/
function encodeRoutePath(url) {
	const parsed = parseURL(url);
	return encodeVueRouterPath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
var ENC_PIPE_RE = /%7C/g;
var ENC_BRACKET_OPEN_RE = /%5B/g;
var ENC_BRACKET_CLOSE_RE = /%5D/g;
var ENC_ENC_SLASH_RE = /%252F/gi;
var HASH_RE = /#/g;
var QUESTION_MARK_RE = /\?/g;
/**
* Apply vue-router's own path encoding, which leaves sub-delimiters like `&`
* and `+` literal. This must stay in sync with `encodeVueRouterPath` in
* `unrouting`, which encodes the route records we need to match against.
*/
function encodeVueRouterPath(value) {
	return encodeURI(value).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/composables/error.js
/** @since 3.0.0 */
var useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
/** @since 3.0.0 */
var showError = (error) => {
	const nuxtError = createError(error);
	try {
		const error = /* @__PURE__ */ useError();
		error.value ||= nuxtError;
	} catch {
		throw nuxtError;
	}
	return nuxtError;
};
/**
* Call a user-provided `app.config.errorHandler` for an error stopped by an
* `onErrorCaptured` hook, which prevents Vue from invoking it (#22691).
*
* @internal
*/
var _invokeAppErrorHandler = (nuxtApp, err, target, info) => {
	const errorHandler = nuxtApp.vueApp.config.errorHandler;
	if (errorHandler && !errorHandler.__nuxt_default) try {
		errorHandler(err, target, info);
	} catch (handlerError) {
		console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
	}
};
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/head/runtime/island-head.js
/**
* No-op `head.push` until the returned `unfreeze` runs. Plugin/transformer
* augmentations on the same head are unaffected.
*/
function freezeHead(head) {
	const realPush = head.push;
	head.push = () => ({
		dispose: () => {},
		patch: () => {},
		_i: 0
	});
	return () => {
		head.push = realPush;
	};
}
// virtual:nuxt:%23build%2Funhead.config.mjs
var appComponentHead = [];
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/head/runtime/plugins/unhead.server.js
var plugin$2 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:head",
	enforce: "pre",
	setup(nuxtApp) {
		const head = nuxtApp.ssrContext.head;
		if (nuxtApp.ssrContext.islandContext) {
			const unfreeze = freezeHead(head);
			nuxtApp.hooks.hookOnce("app:created", unfreeze);
		} else if (appComponentHead.length) nuxtApp.hooks.hookOnce("vue:setup", () => {
			for (const input of appComponentHead) head.push(input);
		});
		nuxtApp.vueApp.use(head);
	}
});
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/diagnostics/manifest.js
/**
* E5xxx
* App manifest / route-rules runtime diagnostics.
*/
var manifestDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// virtual:nuxt:%23build%2Froute-rules.mjs
var virtual_nuxt__23build_2Froute_rules_default = () => ({});
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/composables/manifest.js
function routeRulesMatcher(path) {
	return virtual_nuxt__23build_2Froute_rules_default();
}
function getRouteRules(arg) {
	const path = typeof arg === "string" ? arg : arg.path;
	try {
		return routeRulesMatcher(path);
	} catch (e) {
		manifestDiagnostics.NUXT_E5003({
			path,
			cause: e
		});
		return {};
	}
}
// virtual:nuxt:%23build%2Fmiddleware.mjs
var globalMiddleware = [/* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
	if (!useNuxtApp().ssrContext?.islandContext) return;
})];
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/plugins/router.js
var LITERAL_PATH_RE = /^\/[\w\-./~!$&'()*+,;=:@]*$/;
/** Split a rooted path as the `URL` parser would, or `undefined` if it needs the parser. */
function splitLiteralPath(fullPath) {
	const hashIndex = fullPath.indexOf("#");
	const withoutHash = hashIndex === -1 ? fullPath : fullPath.slice(0, hashIndex);
	const searchIndex = withoutHash.indexOf("?");
	const path = searchIndex === -1 ? withoutHash : withoutHash.slice(0, searchIndex);
	if (path.includes("/.") || !LITERAL_PATH_RE.test(path)) return;
	return {
		path,
		search: searchIndex === -1 ? "" : withoutHash.slice(searchIndex),
		hash: hashIndex === -1 || hashIndex === fullPath.length - 1 ? "" : fullPath.slice(hashIndex)
	};
}
function getRouteFromPath(fullPath, baseURL = "/") {
	const route = fullPath && typeof fullPath === "object" ? fullPath : {};
	if (typeof fullPath === "object") fullPath = stringifyParsedURL({
		pathname: fullPath.path || "",
		search: stringifyQuery(fullPath.query || {}),
		hash: fullPath.hash || ""
	});
	const isRooted = isRootedPath(fullPath);
	let parts = isRooted ? splitLiteralPath(fullPath) : void 0;
	if (!parts) {
		const url = new URL(fullPath, "http://localhost");
		parts = {
			path: url.pathname,
			search: url.search,
			hash: url.hash
		};
	}
	return {
		path: parts.path,
		fullPath,
		query: parts.search ? parseQuery(parts.search) : {},
		hash: parts.hash,
		params: route.params || {},
		name: void 0,
		matched: route.matched || [],
		redirectedFrom: void 0,
		meta: route.meta || {},
		href: isRooted ? baseURL === "/" ? fullPath : joinURL(baseURL, fullPath) : sanitizeAnchorHref(fullPath)
	};
}
var plugin$1 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:router",
	enforce: "pre",
	setup(nuxtApp) {
		const initialURL = nuxtApp.ssrContext.url;
		const routes = [];
		const hooks = {
			"navigate:before": [],
			"resolve:before": [],
			"navigate:after": [],
			"error": []
		};
		const registerHook = (hook, guard) => {
			hooks[hook].push(guard);
			return () => {
				const index = hooks[hook].indexOf(guard);
				if (index !== -1) hooks[hook].splice(index, 1);
			};
		};
		const baseURL = (/* @__PURE__ */ useRuntimeConfig()).app.baseURL;
		const route = reactive(getRouteFromPath(initialURL, baseURL));
		let navigationCounter = 0;
		async function handleNavigation(url, replace) {
			const navigationId = ++navigationCounter;
			try {
				const to = getRouteFromPath(url, baseURL);
				for (const middleware of hooks["navigate:before"]) {
					const result = await middleware(to, route);
					if (navigationId !== navigationCounter) return;
					if (result === false || result instanceof Error) return;
					if (typeof result === "string" && result.length) return await handleNavigation(result, true);
				}
				for (const handler of hooks["resolve:before"]) {
					await handler(to, route);
					if (navigationId !== navigationCounter) return;
				}
				Object.assign(route, to);
				for (const middleware of hooks["navigate:after"]) await middleware(to, route);
			} catch (err) {
				for (const handler of hooks.error) await handler(err);
			} finally {
				if (navigationId === navigationCounter) {
					delete nuxtApp._middlewareTo;
					delete nuxtApp._processingMiddleware;
				}
			}
		}
		const router = {
			currentRoute: computed(() => route),
			isReady: () => Promise.resolve(),
			options: {},
			install: () => Promise.resolve(),
			push: (url) => handleNavigation(url),
			replace: (url) => handleNavigation(url),
			back: () => (void 0).history.go(-1),
			go: (delta) => (void 0).history.go(delta),
			forward: () => (void 0).history.go(1),
			beforeResolve: (guard) => registerHook("resolve:before", guard),
			beforeEach: (guard) => registerHook("navigate:before", guard),
			afterEach: (guard) => registerHook("navigate:after", guard),
			onError: (handler) => registerHook("error", handler),
			resolve: (url) => getRouteFromPath(url, baseURL),
			addRoute: (parentName, route) => {
				routes.push(route);
			},
			getRoutes: () => routes,
			hasRoute: (name) => routes.some((route) => route.name === name),
			removeRoute: (name) => {
				const index = routes.findIndex((route) => route.name === name);
				if (index !== -1) routes.splice(index, 1);
			}
		};
		nuxtApp.vueApp.component("RouterLink", defineComponent({
			functional: true,
			props: {
				to: {
					type: String,
					required: true
				},
				custom: Boolean,
				replace: Boolean,
				activeClass: String,
				exactActiveClass: String,
				ariaCurrentValue: String
			},
			setup: (props, { slots }) => {
				const navigate = () => handleNavigation(props.to, props.replace);
				const resolved = computed(() => router.resolve(props.to));
				const isExternal = computed(() => isAbsoluteHref(props.to));
				return () => {
					const href = resolved.value.href;
					if (props.custom) return slots.default?.({
						href,
						navigate,
						route: resolved.value
					});
					if (isExternal.value) return h("a", { href }, slots);
					return h("a", {
						href,
						onClick: (e) => {
							e.preventDefault();
							return navigate();
						}
					}, slots);
				};
			}
		}));
		nuxtApp._route = route;
		nuxtApp._middleware ||= {
			global: [],
			named: Object.create(null)
		};
		const initialLayout = nuxtApp.payload.state._layout;
		const initialLayoutProps = nuxtApp.payload.state._layoutProps;
		nuxtApp.hooks.hookOnce("app:created", async () => {
			async function runMiddleware(to, from) {
				to.meta = reactive(to.meta || {});
				if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) {
					to.meta.layout = initialLayout;
					to.meta.layoutProps = initialLayoutProps;
				}
				nuxtApp._processingMiddleware = true;
				nuxtApp._middlewareTo = to;
				if (!nuxtApp.ssrContext?.islandContext) {
					const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
					const routeRules = getRouteRules({ path: to.path });
					if (routeRules.appMiddleware) for (const key in routeRules.appMiddleware) {
						const guard = nuxtApp._middleware.named[key];
						if (!guard) continue;
						if (routeRules.appMiddleware[key]) middlewareEntries.add(guard);
						else middlewareEntries.delete(guard);
					}
					for (const middleware of middlewareEntries) {
						const run = () => nuxtApp.runWithContext(() => middleware(to, from));
						const result = await run();
						if (result === false || result instanceof Error) {
							const error = result || createError$1({
								status: 404,
								statusText: `Page Not Found: ${initialURL}`,
								data: { path: initialURL }
							});
							delete nuxtApp._processingMiddleware;
							delete nuxtApp._middlewareTo;
							return nuxtApp.runWithContext(() => showError(error));
						}
						if (result === true) continue;
						if (result || result === false) return result;
					}
				}
			}
			router.beforeEach(async (to, from) => {
				return runMiddleware(to, from);
			});
			router.afterEach(() => {
				delete nuxtApp._processingMiddleware;
				delete nuxtApp._middlewareTo;
			});
			await router.replace(initialURL);
			if (!isEqual(route.fullPath, initialURL)) await nuxtApp.runWithContext(() => navigateTo(route.fullPath));
		});
		return { provide: {
			route,
			router
		} };
	}
});
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/composables/payload.js
/**
* This is an experimental function for configuring passing rich data from server -> client.
* @since 3.4.0
*/
function definePayloadReducer(name, reduce) {
	useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
}
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/plugins/revive-payload.server.js
var isObject = (data) => typeof data === "object" && data !== null;
var reducers = [
	["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
	["EmptyShallowRef", (data) => isObject(data) && isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["EmptyRef", (data) => isObject(data) && isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["ShallowRef", (data) => isObject(data) && isRef(data) && isShallow(data) && data.value],
	["ShallowReactive", (data) => isObject(data) && isReactive(data) && isShallow(data) && toRaw(data)],
	["Ref", (data) => isObject(data) && isRef(data) && data.value],
	["Reactive", (data) => isObject(data) && isReactive(data) && toRaw(data)]
];
// virtual:nuxt:%23build%2Fplugins.server.mjs
var virtual_nuxt__23build_2Fplugins_server_default = [
	plugin$2,
	plugin$1,
	/* @__PURE__ */ defineNuxtPlugin({
		name: "nuxt:revive-payload:server",
		setup() {
			for (const [reducer, fn] of reducers) definePayloadReducer(reducer, fn);
		}
	}),
	/* @__PURE__ */ defineNuxtPlugin({ name: "nuxt:global-components" })
];
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/compat/interval.js
var setInterval = ((() => {
	appDiagnostics.NUXT_E1004();
}));
// ../../packages/core/dist/index.js
var __defProp$1 = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp$1(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var ButtonController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAriaAttributes() {
		return {
			role: "button",
			"aria-disabled": this.props.disabled || this.props.loading ? true : void 0,
			"aria-busy": this.props.loading ? true : void 0,
			tabIndex: this.props.disabled || this.props.loading ? -1 : 0
		};
	}
	getClassNames() {
		const { variant = "primary", size = "md", fullWidth = false, loading = false, disabled = false } = this.props;
		return [
			"ui-button",
			`ui-button--${variant}`,
			`ui-button--${size}`,
			fullWidth ? "ui-button--full-width" : "",
			loading ? "ui-button--loading" : "",
			disabled ? "ui-button--disabled" : ""
		].filter(Boolean).join(" ");
	}
};
var InputController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAriaAttributes() {
		const { disabled = false, readOnly = false, required = false, variant = "default" } = this.props;
		return {
			"aria-disabled": disabled ? true : void 0,
			"aria-readonly": readOnly ? true : void 0,
			"aria-required": required ? true : void 0,
			"aria-invalid": variant === "error" ? true : void 0
		};
	}
	getContainerClasses() {
		const { variant = "default", size = "md", disabled = false, readOnly = false } = this.props;
		return [
			"ui-input-container",
			`ui-input-container--${variant}`,
			`ui-input-container--${size}`,
			disabled ? "ui-input-container--disabled" : "",
			readOnly ? "ui-input-container--readonly" : ""
		].filter(Boolean).join(" ");
	}
	getInputClasses() {
		const { disabled = false, readOnly = false } = this.props;
		return [
			"ui-input",
			disabled ? "ui-input--disabled" : "",
			readOnly ? "ui-input--readonly" : ""
		].filter(Boolean).join(" ");
	}
};
var CheckboxController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAriaAttributes() {
		const { disabled = false, required = false, indeterminate = false, checked = false } = this.props;
		return {
			role: "checkbox",
			"aria-checked": indeterminate ? "mixed" : checked,
			"aria-disabled": disabled ? true : void 0,
			"aria-required": required ? true : void 0
		};
	}
	getClassNames() {
		const { checked = false, indeterminate = false, disabled = false } = this.props;
		return [
			"ui-checkbox-container",
			checked && !indeterminate ? "ui-checkbox-container--checked" : "",
			indeterminate ? "ui-checkbox-container--indeterminate" : "",
			disabled ? "ui-checkbox-container--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getInputClasses() {
		return "ui-checkbox-input";
	}
	getIndicatorClasses() {
		const { checked = false, indeterminate = false } = this.props;
		return [
			"ui-checkbox-indicator",
			checked && !indeterminate ? "ui-checkbox-indicator--checked" : "",
			indeterminate ? "ui-checkbox-indicator--indeterminate" : ""
		].filter(Boolean).join(" ");
	}
};
var RadioController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAriaAttributes() {
		const { checked = false, disabled = false } = this.props;
		return {
			role: "radio",
			"aria-checked": checked,
			"aria-disabled": disabled ? true : void 0
		};
	}
	getClassNames() {
		const { checked = false, disabled = false } = this.props;
		return [
			"ui-radio-container",
			checked ? "ui-radio-container--checked" : "",
			disabled ? "ui-radio-container--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getInputClasses() {
		return "ui-radio-input";
	}
	getIndicatorClasses() {
		const { checked = false } = this.props;
		return ["ui-radio-indicator", checked ? "ui-radio-indicator--checked" : ""].filter(Boolean).join(" ");
	}
};
var FieldController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getContainerClasses() {
		const { disabled = false, error } = this.props;
		return [
			"ui-field",
			error ? "ui-field--error" : "",
			disabled ? "ui-field--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getLabelClasses() {
		const { required = false } = this.props;
		return ["ui-field__label", required ? "ui-field__label--required" : ""].filter(Boolean).join(" ");
	}
	getHelperTextClasses() {
		return "ui-field__helper-text";
	}
	getErrorTextClasses() {
		return "ui-field__error-text";
	}
	getAriaAttributes() {
		const { error, required = false, disabled = false } = this.props;
		return {
			"aria-invalid": error ? true : void 0,
			"aria-required": required ? true : void 0,
			"aria-disabled": disabled ? true : void 0
		};
	}
	hasError() {
		return !!this.props.error;
	}
	hasHelperText() {
		return !!this.props.helperText;
	}
};
var FieldGroupController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getContainerClasses() {
		const { disabled = false } = this.props;
		return ["ui-field-group", disabled ? "ui-field-group--disabled" : ""].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { required = false, disabled = false } = this.props;
		return {
			"aria-disabled": disabled ? true : void 0,
			"aria-required": required ? true : void 0
		};
	}
	isDisabled() {
		return this.props.disabled;
	}
};
var FormController = class {
	constructor(options) {
		__publicField(this, "values");
		__publicField(this, "initialValues");
		__publicField(this, "errors", {});
		__publicField(this, "touched", {});
		__publicField(this, "isSubmitting", false);
		__publicField(this, "validateFn");
		__publicField(this, "onSubmitFn");
		__publicField(this, "listeners", /* @__PURE__ */ new Set());
		this.initialValues = { ...options.initialValues };
		this.values = { ...options.initialValues };
		const validate = options.validate;
		this.validateFn = validate ? (values) => validate(values) : void 0;
		const onSubmit = options.onSubmit;
		this.onSubmitFn = onSubmit ? (values) => onSubmit(values) : void 0;
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	}
	notify() {
		this.listeners.forEach((listener) => {
			listener();
		});
	}
	getValues() {
		return this.values;
	}
	getValue(name) {
		return this.values[name];
	}
	setFieldValue(name, value, shouldValidate = true) {
		this.values = {
			...this.values,
			[name]: value
		};
		if (shouldValidate && this.validateFn) this.validateForm();
		else this.notify();
	}
	getErrors() {
		return this.errors;
	}
	getFieldError(name) {
		return this.errors[name];
	}
	setFieldError(name, error) {
		this.errors = {
			...this.errors,
			[name]: error
		};
		this.notify();
	}
	getTouched() {
		return this.touched;
	}
	isFieldTouched(name) {
		return !!this.touched[name];
	}
	setFieldTouched(name, isTouched = true, shouldValidate = true) {
		this.touched = {
			...this.touched,
			[name]: isTouched
		};
		if (shouldValidate && this.validateFn) this.validateForm();
		else this.notify();
	}
	getIsSubmitting() {
		return this.isSubmitting;
	}
	async validateForm() {
		if (!this.validateFn) {
			this.errors = {};
			this.notify();
			return {};
		}
		try {
			const res = await this.validateFn(this.values);
			this.errors = res;
		} catch (err) {
			if (err && typeof err === "object" && "errors" in err) this.errors = err.errors;
		}
		this.notify();
		return this.errors;
	}
	async handleSubmit(e) {
		if (e?.preventDefault) e.preventDefault();
		this.isSubmitting = true;
		const allTouched = {};
		Object.keys(this.values).forEach((key) => {
			allTouched[key] = true;
		});
		this.touched = allTouched;
		const validationErrors = await this.validateForm();
		if (!Object.values(validationErrors).some((err) => Boolean(err)) && this.onSubmitFn) try {
			await this.onSubmitFn(this.values);
		} finally {
			this.isSubmitting = false;
			this.notify();
		}
		else {
			this.isSubmitting = false;
			this.notify();
		}
	}
	resetForm(nextValues) {
		const resetTo = nextValues ? { ...nextValues } : { ...this.initialValues };
		this.values = resetTo;
		this.errors = {};
		this.touched = {};
		this.isSubmitting = false;
		this.notify();
	}
};
var FormFieldController = class {
	constructor(options) {
		__publicField(this, "name");
		__publicField(this, "itemId");
		this.name = options.name;
		this.itemId = options.itemId ?? `evara-form-item-${Math.random().toString(36).substring(2, 9)}`;
	}
	getName() {
		return this.name;
	}
	getItemId() {
		return this.itemId;
	}
	getControlId() {
		return `${this.itemId}-control`;
	}
	getDescriptionId() {
		return `${this.itemId}-description`;
	}
	getMessageId() {
		return `${this.itemId}-message`;
	}
	getControlAriaAttributes(hasError, hasDescription) {
		const describedByParts = [];
		if (hasDescription) describedByParts.push(this.getDescriptionId());
		if (hasError) describedByParts.push(this.getMessageId());
		return {
			id: this.getControlId(),
			"aria-invalid": hasError ? "true" : void 0,
			"aria-describedby": describedByParts.length > 0 ? describedByParts.join(" ") : void 0
		};
	}
	getLabelProps() {
		return { htmlFor: this.getControlId() };
	}
};
var InputGroupController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getContainerClasses() {
		const { size = "md", disabled = false } = this.props;
		return [
			"ui-input-group",
			`ui-input-group--${size}`,
			disabled ? "ui-input-group--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { disabled = false } = this.props;
		return { "aria-disabled": disabled ? true : void 0 };
	}
	isDisabled() {
		return this.props.disabled;
	}
};
var InputOTPController = class {
	constructor(props) {
		__publicField(this, "props");
		__publicField(this, "currentIndex", 0);
		this.props = props;
	}
	getContainerClasses() {
		const { size = "md", disabled = false } = this.props;
		return [
			"ui-input-otp",
			`ui-input-otp--${size}`,
			disabled ? "ui-input-otp--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getInputClasses(index) {
		const { disabled = false } = this.props;
		return [
			"ui-input-otp__input",
			`ui-input-otp__input--${index.toString()}`,
			disabled ? "ui-input-otp__input--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { disabled = false, length = 6 } = this.props;
		return {
			role: "group",
			"aria-disabled": disabled ? true : void 0,
			"aria-label": `One-time password, ${length.toString()} digits`
		};
	}
	handleKeyDown(event, index, value) {
		const { length = 6, disabled = false } = this.props;
		if (disabled) return;
		const key = event.key;
		if (key === "Backspace") {
			if (!value[index]) this.currentIndex = Math.max(0, index - 1);
			else this.currentIndex = index;
			return;
		}
		if (key === "ArrowLeft") {
			this.currentIndex = Math.max(0, index - 1);
			return;
		}
		if (key === "ArrowRight") {
			this.currentIndex = Math.min(length - 1, index + 1);
			return;
		}
		if (/^\d$/.test(key)) this.currentIndex = Math.min(length - 1, index + 1);
	}
	handlePaste(event, length) {
		const { disabled = false } = this.props;
		if (disabled) return null;
		return (event.clipboardData?.getData("text") ?? "").replace(/\D/g, "").slice(0, length) || null;
	}
	getCurrentIndex() {
		return this.currentIndex;
	}
	setCurrentIndex(index) {
		this.currentIndex = index;
	}
	isDisabled() {
		return this.props.disabled;
	}
	getLength() {
		return this.props.length ?? 6;
	}
};
var CardController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getCardClasses() {
		const { variant = "default", elevation = "md" } = this.props;
		return [
			"ui-card",
			`ui-card--${variant}`,
			`ui-card--elevation-${elevation}`
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { disabled } = this.props;
		return { "aria-disabled": disabled ? true : void 0 };
	}
};
var SeparatorController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getSeparatorClasses() {
		const { orientation = "horizontal", color = "default" } = this.props;
		return [
			"ui-separator",
			`ui-separator--${orientation}`,
			`ui-separator--${color}`
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { orientation = "horizontal" } = this.props;
		return {
			role: "separator",
			"aria-orientation": orientation
		};
	}
};
var AvatarController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAvatarClasses() {
		const { size = "md", status } = this.props;
		return [
			"ui-avatar",
			`ui-avatar--${size}`,
			status ? `ui-avatar--status-${status}` : ""
		].filter(Boolean).join(" ");
	}
	getImageClasses() {
		return "ui-avatar__image";
	}
	getInitialsClasses() {
		return "ui-avatar__initials";
	}
	getStatusIndicatorClasses() {
		return "ui-avatar__status-indicator";
	}
	getAriaAttributes() {
		const { alt, status } = this.props;
		return {
			"aria-label": alt ?? "Avatar",
			"aria-hidden": status ? void 0 : void 0
		};
	}
	hasImage() {
		return !!this.props.src;
	}
	hasInitials() {
		return !!this.props.initials;
	}
	hasStatus() {
		return !!this.props.status;
	}
	getStatus() {
		return this.props.status;
	}
};
var BadgeController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getBadgeClasses() {
		const { color = "default", size = "sm", position } = this.props;
		return [
			"ui-badge",
			`ui-badge--${color}`,
			`ui-badge--${size}`,
			position ? `ui-badge--${position}` : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return { role: "status" };
	}
	getPosition() {
		return this.props.position;
	}
};
var AlertController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAlertClasses() {
		const { variant = "info" } = this.props;
		return ["ui-alert", `ui-alert--${variant}`].filter(Boolean).join(" ");
	}
	getIconClasses() {
		return "ui-alert__icon";
	}
	getContentClasses() {
		return "ui-alert__content";
	}
	getCloseButtonClasses() {
		return "ui-alert__close-button";
	}
	getAriaAttributes() {
		return {
			role: "alert",
			"aria-live": "polite",
			"aria-atomic": true
		};
	}
	isDismissible() {
		return this.props.dismissible;
	}
	shouldShowIcon() {
		return this.props.showIcon;
	}
	getVariant() {
		return this.props.variant;
	}
};
var ProgressBarController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getProgressBarClasses() {
		const { size = "md", color = "default", indeterminate = false } = this.props;
		return [
			"ui-progress-bar",
			`ui-progress-bar--${size}`,
			`ui-progress-bar--${color}`,
			indeterminate ? "ui-progress-bar--indeterminate" : ""
		].filter(Boolean).join(" ");
	}
	getFillClasses() {
		return "ui-progress-bar__fill";
	}
	getAriaAttributes() {
		const { value = 0, indeterminate = false } = this.props;
		return {
			role: "progressbar",
			"aria-valuenow": indeterminate ? void 0 : value,
			"aria-valuemin": indeterminate ? void 0 : 0,
			"aria-valuemax": indeterminate ? void 0 : 100,
			"aria-valuetext": indeterminate ? "Loading..." : `${value.toString()}%`
		};
	}
	getFillStyle() {
		const { value = 0, indeterminate = false } = this.props;
		if (indeterminate) return;
		return { width: `${Math.min(100, Math.max(0, value)).toString()}%` };
	}
	isIndeterminate() {
		return this.props.indeterminate;
	}
	getValue() {
		return this.props.value;
	}
};
var SkeletonController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getSkeletonClasses() {
		const { shape = "text", animated = true } = this.props;
		return [
			"ui-skeleton",
			`ui-skeleton--${shape}`,
			animated ? "ui-skeleton--animated" : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return {
			role: "status",
			"aria-label": "Loading..."
		};
	}
	getShape() {
		return this.props.shape;
	}
	isAnimated() {
		return this.props.animated;
	}
};
var SpinnerController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getSpinnerClasses() {
		const { size = "md", color = "default" } = this.props;
		return [
			"ui-spinner",
			`ui-spinner--${size}`,
			`ui-spinner--${color}`
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return {
			role: "status",
			"aria-label": "Loading..."
		};
	}
	getSize() {
		return this.props.size;
	}
	getColor() {
		return this.props.color;
	}
};
var BreadcrumbController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getBreadcrumbClasses() {
		return "ui-breadcrumb";
	}
	getListClasses() {
		return "ui-breadcrumb__list";
	}
	getItemClasses(isCurrent) {
		return ["ui-breadcrumb__item", isCurrent ? "ui-breadcrumb__item--current" : ""].filter(Boolean).join(" ");
	}
	getLinkClasses() {
		return "ui-breadcrumb__link";
	}
	getCurrentClasses() {
		return "ui-breadcrumb__current";
	}
	getSeparatorClasses() {
		return "ui-breadcrumb__separator";
	}
	getAriaAttributes() {
		return {
			role: "navigation",
			"aria-label": "Breadcrumb"
		};
	}
	getSeparator() {
		return this.props.separator ?? "/";
	}
	getItems() {
		return this.props.items;
	}
};
var PaginationController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getPaginationClasses() {
		const { size = "md" } = this.props;
		return ["ui-pagination", `ui-pagination--${size}`].filter(Boolean).join(" ");
	}
	getListClasses() {
		return "ui-pagination__list";
	}
	getItemClasses(isActive, isDisabled) {
		return [
			"ui-pagination__item",
			isActive ? "ui-pagination__item--active" : "",
			isDisabled ? "ui-pagination__item--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getLinkClasses() {
		return "ui-pagination__link";
	}
	getInfoClasses() {
		return "ui-pagination__info";
	}
	getAriaAttributes() {
		return {
			role: "navigation",
			"aria-label": "Pagination"
		};
	}
	getCurrentPage() {
		return this.props.currentPage;
	}
	getTotalPages() {
		return this.props.totalPages;
	}
	getItemsPerPage() {
		return this.props.itemsPerPage;
	}
	getTotalItems() {
		return this.props.totalItems;
	}
	canGoToPrev() {
		return this.props.currentPage > 1;
	}
	canGoToNext() {
		return this.props.currentPage < this.props.totalPages;
	}
	getVisiblePages() {
		const { currentPage, totalPages } = this.props;
		const pages = [];
		if (totalPages <= 7) for (let i = 1; i <= totalPages; i++) pages.push(i);
		else if (currentPage <= 4) {
			for (let i = 1; i <= 5; i++) pages.push(i);
			pages.push(-1);
			pages.push(totalPages);
		} else if (currentPage >= totalPages - 3) {
			pages.push(1);
			pages.push(-1);
			for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
		} else {
			pages.push(1);
			pages.push(-1);
			for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
			pages.push(-1);
			pages.push(totalPages);
		}
		return pages;
	}
};
var DialogController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getDialogClasses() {
		return "ui-dialog";
	}
	getOverlayClasses() {
		return "ui-dialog__overlay";
	}
	getContentClasses() {
		return "ui-dialog__content";
	}
	getHeaderClasses() {
		return "ui-dialog__header";
	}
	getBodyClasses() {
		return "ui-dialog__body";
	}
	getFooterClasses() {
		return "ui-dialog__footer";
	}
	getCloseButtonClasses() {
		return "ui-dialog__close-button";
	}
	getAriaAttributes() {
		const { id, ariaLabelledBy, ariaDescribedBy } = this.props;
		return {
			role: "dialog",
			"aria-modal": true,
			"aria-labelledby": ariaLabelledBy,
			"aria-describedby": ariaDescribedBy,
			id
		};
	}
	shouldCloseOnEscape() {
		return this.props.closeOnEscape !== false;
	}
	shouldCloseOnOverlayClick() {
		return this.props.closeOnOverlayClick !== false;
	}
	shouldTrapFocus() {
		return this.props.trapFocus !== false;
	}
	isOpen() {
		return this.props.open;
	}
	getDataAttributes() {
		return { "data-state": this.props.open ? "open" : "closed" };
	}
};
var PopoverController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getPopoverClasses() {
		const { position = "bottom" } = this.props;
		return ["ui-popover", `ui-popover--${position}`].filter(Boolean).join(" ");
	}
	getContentClasses() {
		return "ui-popover__content";
	}
	getArrowClasses() {
		return "ui-popover__arrow";
	}
	getAriaAttributes() {
		return {
			role: "dialog",
			"aria-modal": false
		};
	}
	shouldCloseOnClickOutside() {
		return this.props.closeOnClickOutside !== false;
	}
	getPosition() {
		return this.props.position;
	}
	isOpen() {
		return this.props.open;
	}
	getDataAttributes() {
		return {
			"data-state": this.props.open ? "open" : "closed",
			"data-side": this.props.position ?? "bottom"
		};
	}
};
var AlertDialogController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getAlertDialogClasses() {
		return "ui-alert-dialog";
	}
	getOverlayClasses() {
		return "ui-alert-dialog__overlay";
	}
	getContentClasses() {
		return "ui-alert-dialog__content";
	}
	getHeaderClasses() {
		return "ui-alert-dialog__header";
	}
	getTitleClasses() {
		return "ui-alert-dialog__title";
	}
	getBodyClasses() {
		return "ui-alert-dialog__body";
	}
	getDescriptionClasses() {
		return "ui-alert-dialog__description";
	}
	getFooterClasses() {
		return "ui-alert-dialog__footer";
	}
	getConfirmButtonClasses() {
		return "ui-alert-dialog__confirm-button";
	}
	getCancelButtonClasses() {
		return "ui-alert-dialog__cancel-button";
	}
	getAriaAttributes() {
		const { title, description } = this.props;
		return {
			role: "alertdialog",
			"aria-modal": true,
			"aria-labelledby": title ? "alert-dialog-title" : void 0,
			"aria-describedby": description ? "alert-dialog-description" : void 0
		};
	}
	getTitle() {
		return this.props.title;
	}
	getDescription() {
		return this.props.description;
	}
	getConfirmLabel() {
		return this.props.confirmLabel ?? "Confirm";
	}
	getCancelLabel() {
		return this.props.cancelLabel ?? "Cancel";
	}
	isOpen() {
		return this.props.open;
	}
};
var ButtonGroupController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getButtonGroupClasses() {
		const { orientation = "horizontal", size = "md" } = this.props;
		return [
			"ui-button-group",
			`ui-button-group--${orientation}`,
			`ui-button-group--${size}`
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return { role: "group" };
	}
	getOrientation() {
		return this.props.orientation;
	}
	getSize() {
		return this.props.size;
	}
};
var SelectController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getSelectClasses() {
		const { size = "md", disabled = false, multiple = false } = this.props;
		return [
			"ui-select",
			`ui-select--${size}`,
			disabled ? "ui-select--disabled" : "",
			multiple ? "ui-select--multiple" : ""
		].filter(Boolean).join(" ");
	}
	getTriggerClasses() {
		return "ui-select__trigger";
	}
	getDropdownClasses() {
		return "ui-select__dropdown";
	}
	getOptionClasses(option, isSelected, isHighlighted) {
		return [
			"ui-select__option",
			isSelected ? "ui-select__option--selected" : "",
			isHighlighted ? "ui-select__option--highlighted" : "",
			option.disabled ? "ui-select__option--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getSearchInputClasses() {
		return "ui-select__search";
	}
	getAriaAttributes() {
		const { multiple, disabled, placeholder } = this.props;
		return {
			role: "combobox",
			"aria-expanded": false,
			"aria-haspopup": "listbox",
			"aria-disabled": disabled,
			"aria-placeholder": placeholder,
			"aria-multiselectable": multiple
		};
	}
	getOptions() {
		return this.props.options;
	}
	isMultiple() {
		return this.props.multiple;
	}
	isSearchable() {
		return this.props.searchable;
	}
	isDisabled() {
		return this.props.disabled;
	}
	getPlaceholder() {
		return this.props.placeholder;
	}
	getValue() {
		return this.props.value;
	}
	getDefaultValue() {
		return this.props.defaultValue;
	}
};
var DatePickerController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getDatePickerClasses() {
		const { size = "md", disabled = false, range = false } = this.props;
		return [
			"ui-date-picker",
			`ui-date-picker--${size}`,
			disabled ? "ui-date-picker--disabled" : "",
			range ? "ui-date-picker--range" : ""
		].filter(Boolean).join(" ");
	}
	getTriggerClasses() {
		return "ui-date-picker__trigger";
	}
	getCalendarClasses() {
		return "ui-date-picker__calendar";
	}
	getHeaderClasses() {
		return "ui-date-picker__header";
	}
	getMonthClasses() {
		return "ui-date-picker__month";
	}
	getYearClasses() {
		return "ui-date-picker__year";
	}
	getNavigationClasses() {
		return "ui-date-picker__navigation";
	}
	getDaysHeaderClasses() {
		return "ui-date-picker__days-header";
	}
	getDayClasses() {
		return "ui-date-picker__day";
	}
	getDateClasses(_date, isSelected, isInRange, isDisabled) {
		return [
			"ui-date-picker__date",
			isSelected ? "ui-date-picker__date--selected" : "",
			isInRange ? "ui-date-picker__date--in-range" : "",
			isDisabled ? "ui-date-picker__date--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { disabled, placeholder } = this.props;
		return {
			role: "textbox",
			"aria-disabled": disabled,
			"aria-placeholder": placeholder
		};
	}
	isRange() {
		return this.props.range;
	}
	isDisabled() {
		return this.props.disabled;
	}
	getPlaceholder() {
		return this.props.placeholder;
	}
	getValue() {
		return this.props.value;
	}
	getDefaultValue() {
		return this.props.defaultValue;
	}
	getMinDate() {
		return this.props.minDate;
	}
	getMaxDate() {
		return this.props.maxDate;
	}
	isDateDisabled(date) {
		const { minDate, maxDate } = this.props;
		if (minDate && date < minDate) return true;
		if (maxDate && date > maxDate) return true;
		return false;
	}
	isDateSelected(date) {
		const value = this.props.value;
		if (!value) return false;
		if (this.isRange()) {
			const range = value;
			const startSelected = range.start ? this.isSameDay(date, range.start) : false;
			const endSelected = range.end ? this.isSameDay(date, range.end) : false;
			if (startSelected) return true;
			if (endSelected) return true;
			return false;
		}
		return this.isSameDay(date, value);
	}
	isDateInRange(date) {
		if (!this.isRange()) return false;
		const value = this.props.value;
		if (!value.start || !value.end) return false;
		return date >= value.start && date <= value.end;
	}
	isSameDay(date1, date2) {
		return date1.getFullYear() === date2.getFullYear() && date1.getMonth() === date2.getMonth() && date1.getDate() === date2.getDate();
	}
};
var CalendarController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getCalendarClasses() {
		return "ui-calendar";
	}
	getHeaderClasses() {
		return "ui-calendar__header";
	}
	getMonthClasses() {
		return "ui-calendar__month";
	}
	getYearClasses() {
		return "ui-calendar__year";
	}
	getNavigationClasses() {
		return "ui-calendar__navigation";
	}
	getDaysHeaderClasses() {
		return "ui-calendar__days-header";
	}
	getDayClasses() {
		return "ui-calendar__day";
	}
	getDateClasses(_date, isSelected, isToday, isDisabled) {
		return [
			"ui-calendar__date",
			isSelected ? "ui-calendar__date--selected" : "",
			isToday ? "ui-calendar__date--today" : "",
			isDisabled ? "ui-calendar__date--disabled" : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return {
			role: "grid",
			"aria-label": "Calendar"
		};
	}
	getValue() {
		return this.props.value;
	}
	getDefaultValue() {
		return this.props.defaultValue;
	}
	getMinDate() {
		return this.props.minDate;
	}
	getMaxDate() {
		return this.props.maxDate;
	}
	getDisabledDates() {
		return this.props.disabledDates;
	}
	isDateDisabled(date) {
		const { minDate, maxDate, disabledDates } = this.props;
		if (minDate && date < minDate) return true;
		if (maxDate && date > maxDate) return true;
		if (disabledDates) return disabledDates.some((disabledDate) => this.isSameDay(date, disabledDate));
		return false;
	}
	isDateSelected(date) {
		const value = this.props.value;
		if (!value) return false;
		return this.isSameDay(date, value);
	}
	isDateToday(date) {
		const today = /* @__PURE__ */ new Date();
		return this.isSameDay(date, today);
	}
	isSameDay(date1, date2) {
		return date1.getFullYear() === date2.getFullYear() && date1.getMonth() === date2.getMonth() && date1.getDate() === date2.getDate();
	}
};
var ContextMenuController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getContextMenuClasses() {
		return "ui-context-menu";
	}
	getItemClasses(disabled, divider) {
		return [
			"ui-context-menu__item",
			disabled ? "ui-context-menu__item--disabled" : "",
			divider ? "ui-context-menu__item--divider" : ""
		].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return { role: "menu" };
	}
	getItems() {
		return this.props.items;
	}
	getPosition() {
		return {
			x: this.props.x ?? 0,
			y: this.props.y ?? 0
		};
	}
	isOpen() {
		return this.props.open;
	}
};
var CarouselController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getCarouselClasses() {
		return "ui-carousel";
	}
	getTrackClasses() {
		return "ui-carousel__track";
	}
	getSlideClasses() {
		return "ui-carousel__slide";
	}
	getArrowClasses() {
		return "ui-carousel__arrow";
	}
	getArrowPrevClasses() {
		return "ui-carousel__arrow--prev";
	}
	getArrowNextClasses() {
		return "ui-carousel__arrow--next";
	}
	getDotsClasses() {
		return "ui-carousel__dots";
	}
	getDotClasses(isActive) {
		return ["ui-carousel__dot", isActive ? "ui-carousel__dot--active" : ""].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return {
			role: "region",
			"aria-label": "Carousel"
		};
	}
	isAutoplay() {
		return this.props.autoplay;
	}
	getInterval() {
		return this.props.interval ?? 5e3;
	}
	isInfinite() {
		return this.props.infinite;
	}
	showArrows() {
		return this.props.showArrows !== false;
	}
	showDots() {
		return this.props.showDots !== false;
	}
};
var ResizableController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getResizableClasses() {
		return "ui-resizable";
	}
	getHandleClasses(handle) {
		return ["ui-resizable__handle", `ui-resizable__handle--${handle}`].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		return {
			role: "region",
			"aria-label": "Resizable"
		};
	}
	getWidth() {
		return this.props.width;
	}
	getHeight() {
		return this.props.height;
	}
	getMinWidth() {
		return this.props.minWidth;
	}
	getMaxWidth() {
		return this.props.maxWidth;
	}
	getMinHeight() {
		return this.props.minHeight;
	}
	getMaxHeight() {
		return this.props.maxHeight;
	}
	getHandles() {
		return this.props.handles ?? ["se"];
	}
	constrainWidth(width) {
		const minWidth = this.getMinWidth();
		const maxWidth = this.getMaxWidth();
		if (minWidth !== void 0 && width < minWidth) return minWidth;
		if (maxWidth !== void 0 && width > maxWidth) return maxWidth;
		return width;
	}
	constrainHeight(height) {
		const minHeight = this.getMinHeight();
		const maxHeight = this.getMaxHeight();
		if (minHeight !== void 0 && height < minHeight) return minHeight;
		if (maxHeight !== void 0 && height > maxHeight) return maxHeight;
		return height;
	}
};
var SliderController = class {
	constructor(props) {
		__publicField(this, "props");
		this.props = props;
	}
	getSliderClasses() {
		const { size = "md", disabled = false, range = false } = this.props;
		return [
			"ui-slider",
			`ui-slider--${size}`,
			disabled ? "ui-slider--disabled" : "",
			range ? "ui-slider--range" : ""
		].filter(Boolean).join(" ");
	}
	getTrackClasses() {
		return "ui-slider__track";
	}
	getFillClasses() {
		return "ui-slider__fill";
	}
	getThumbClasses(isActive) {
		return ["ui-slider__thumb", isActive ? "ui-slider__thumb--active" : ""].filter(Boolean).join(" ");
	}
	getAriaAttributes() {
		const { disabled, min, max, step } = this.props;
		const value = this.getValue();
		return {
			role: "slider",
			"aria-disabled": disabled,
			"aria-valuemin": min,
			"aria-valuemax": max,
			"aria-valuenow": value,
			"aria-valuetext": value?.toString(),
			"aria-valuetep": step
		};
	}
	getValue() {
		return this.props.value ?? this.props.defaultValue;
	}
	getMin() {
		return this.props.min ?? 0;
	}
	getMax() {
		return this.props.max ?? 100;
	}
	getStep() {
		return this.props.step ?? 1;
	}
	isRange() {
		return this.props.range;
	}
	isDisabled() {
		return this.props.disabled;
	}
	getPercentage(value) {
		const min = this.getMin();
		const max = this.getMax();
		const percentage = (value - min) / (max - min) * 100;
		return Math.max(0, Math.min(100, percentage));
	}
	getValueFromPercentage(percentage) {
		const min = this.getMin();
		const max = this.getMax();
		const step = this.getStep();
		const rawValue = min + percentage / 100 * (max - min);
		const steppedValue = Math.round(rawValue / step) * step;
		return Math.max(min, Math.min(max, steppedValue));
	}
};
/**
* @file utils.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary DOM manipulation, prop merging, and keyboard constants utilities.
*
* @description
* Implements prop merging algorithms with event handler chaining, focusable DOM element querying,
* safe focus execution helpers, and keyboard event code constants.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file index.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Utility functions and string formatting helpers for core controllers.
*
* @description
* Provides class name concatenation helper `cn`, unique DOM ID generator `createId`,
* execution debouncer `debounce`, and re-exports object property merging helpers.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file index.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Core design system constants for sizes, variants, and colors.
*
* @description
* Defines immutable constant maps for element dimensions, visual style variants,
* and semantic status color tokens across all Evara UI component controllers.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Button.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Button component state and accessibility attributes.
*
* @description
* Computes CSS class names, tab index values, and ARIA accessibility properties for framework-agnostic buttons.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Input.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Input text box component.
*
* @description
* Computes class names, sizing indicators, error/success variants, disabled/readonly states, and text input ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Checkbox.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Checkbox form input component.
*
* @description
* Computes checked, unchecked, and indeterminate (mixed) state class names, indicator styles, and ARIA attributes for checkboxes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Radio.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controllers for Radio and RadioGroup components.
*
* @description
* Computes CSS class names, checked radio indicators, disabled state styles, and accessibility radiogroup/radio ARIA roles.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Field.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Field form wrapper component.
*
* @description
* Computes container class names, required label styles, helper/error text styling, and invalid/required ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file FieldGroup.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for FieldGroup form input grouping component.
*
* @description
* Computes CSS class names, disabled states, required field group status, and group accessibility ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Form.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Form state management, validation, and submission processing.
*
* @description
* Manages form field values, validation callbacks, touched flags, submit listeners, error maps, and reset actions.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Field.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless FormFieldController logic for field identification and ARIA binding metadata.
*
* @description
* Manages form field element IDs, label associations, error indicator IDs, and control ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file InputGroup.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for InputGroup container component.
*
* @description
* Computes class names, sizing indicators, disabled states, and ARIA group accessibility attributes for input groups.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file InputOTP.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for InputOTP digit code component.
*
* @description
* Computes class names, digit focus indices, arrow/backspace keyboard navigation, paste extraction, and group ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Card.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Card component styling and accessibility attributes.
*
* @description
* Computes container class names, elevation levels, and ARIA disabled attributes for framework-agnostic cards.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Separator.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Separator divider line component.
*
* @description
* Computes class names for horizontal and vertical layout dividers, color themes, and separator ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Avatar.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Avatar user profile picture components.
*
* @description
* Computes CSS class names, status indicator styling, initials fallback flags, and ARIA labels for user avatars.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Badge.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Badge component styling and accessibility status roles.
*
* @description
* Computes class names, color tokens, sizing indicators, positioning classes, and ARIA status roles for badges.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Alert.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for the Alert component state and accessibility attributes.
*
* @description
* Manages class names, ARIA accessibility attributes, dismissibility flags, and icon rendering states
* for the framework-agnostic Alert component.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ProgressBar.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for ProgressBar progress indicator component.
*
* @description
* Computes class names, fill bar width styles, indeterminate progress animation flags, and progressbar ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Skeleton.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Skeleton content loading placeholder component.
*
* @description
* Computes class names, shapes (text, circle, rectangle, square), pulse animations, and status loading ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Spinner.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Spinner loading indicator component.
*
* @description
* Computes class names, sizing indicators, color variants, and status loading ARIA attributes for spinning activity indicators.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Breadcrumb.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Breadcrumb navigation links component.
*
* @description
* Computes class names for breadcrumb containers, items, current links, separators, and navigation ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Pagination.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Pagination page navigation component.
*
* @description
* Computes pagination button class names, page ellipsis truncations, prev/next availability, and navigation ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Dialog.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Dialog modal window component.
*
* @description
* Computes class names, focus trap policies, overlay dismiss flags, escape key listeners, and modal ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Popover.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Popover overlay content component.
*
* @description
* Computes class names, positioning alignment flags, click-outside policies, data attributes, and dialog ARIA attributes for popovers.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file AlertDialog.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for AlertDialog modal dialog component.
*
* @description
* Manages class names, accessibility ARIA attributes, modal state flags, and button label accessors for alert dialogs.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ButtonGroup.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for ButtonGroup layout component.
*
* @description
* Computes CSS class names, orientation layout flags, size overrides, and group ARIA accessibility roles for button groups.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Select.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Select dropdown menu component.
*
* @description
* Computes class names for select triggers, dropdown lists, search filters, multiselect states, and combobox ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file DatePicker.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for DatePicker single and date-range selection components.
*
* @description
* Computes class names, date ranges, min/max bounds checking, selected date highlights, and text input ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Calendar.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Calendar date selection component.
*
* @description
* Computes calendar grid CSS classes, date disability states, min/max bounds checking,
* selection flags, and grid accessibility ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ContextMenu.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for ContextMenu popup component.
*
* @description
* Computes context menu positioning coordinates, menu item classes, disabled/divider state flags, and menu ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Carousel.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Carousel image and content slider component.
*
* @description
* Computes class names for carousel tracks, slides, arrows, pagination indicators, autoplay intervals, and ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Resizable.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Resizable panel layout component.
*
* @description
* Computes class names for resizable panels, handles, dimension constraints (min/max width and height), and region ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Slider.controller.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Headless controller for Slider numeric range input component.
*
* @description
* Computes slider track class names, thumb drag states, min/max step math conversions, percentage positions, and slider ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file index.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary HTML Custom Elements implementation for framework-agnostic web components.
*
* @description
* Implements native Web Component custom element classes powered by Evara headless controllers,
* encapsulating shadow DOM styles and registration utilities for standalone HTML applications.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Theme.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Core theme tokens and CSS custom property generator engine.
*
* @description
* Defines theme token interface schemas, default light/dark mode color palettes,
* theme mode union types, and dynamic CSS variable dictionary generator functions.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file index.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Main entry point for the @bleckwolf25/core package.
*
* @description
* Re-exports core types, utility functions, constants, headless component controllers,
* HTML custom elements, and the dynamic CSS token theme engine.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
// ../../packages/vue/dist/index.js
var __defProp = Object.defineProperty;
var __export = (target, all) => {
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
};
__export({}, {
	Alert: () => Alert,
	AlertDialog: () => AlertDialog,
	Avatar: () => Avatar,
	Badge: () => Badge,
	Breadcrumb: () => Breadcrumb,
	Button: () => Button,
	ButtonGroup: () => ButtonGroup,
	Calendar: () => Calendar,
	Card: () => Card,
	Carousel: () => Carousel,
	Checkbox: () => Checkbox,
	ContextMenu: () => ContextMenu,
	DatePicker: () => DatePicker,
	Dialog: () => Dialog,
	DialogBody: () => DialogBody,
	DialogClose: () => DialogClose,
	DialogComponent: () => DialogComponent,
	DialogContent: () => DialogContent,
	DialogDescription: () => DialogDescription,
	DialogFooter: () => DialogFooter,
	DialogHeader: () => DialogHeader,
	DialogKey: () => DialogKey,
	DialogOverlay: () => DialogOverlay,
	DialogRoot: () => DialogRoot,
	DialogTitle: () => DialogTitle,
	DialogTrigger: () => DialogTrigger,
	Field: () => Field,
	FieldGroup: () => FieldGroup,
	FieldGroupKey: () => FieldGroupKey,
	Form: () => Form,
	FormComponent: () => FormComponent,
	FormControl: () => FormControl,
	FormDescription: () => FormDescription,
	FormField: () => FormField,
	FormItem: () => FormItem,
	FormLabel: () => FormLabel,
	FormMessage: () => FormMessage,
	Input: () => Input,
	InputGroup: () => InputGroup,
	InputOTP: () => InputOTP,
	Pagination: () => Pagination,
	Popover: () => Popover,
	PopoverClose: () => PopoverClose,
	PopoverComponent: () => PopoverComponent,
	PopoverContent: () => PopoverContent,
	PopoverRoot: () => PopoverRoot,
	PopoverTrigger: () => PopoverTrigger,
	ProgressBar: () => ProgressBar,
	Radio: () => Radio,
	Resizable: () => Resizable,
	Select: () => Select,
	Separator: () => Separator,
	Skeleton: () => Skeleton,
	Slider: () => Slider,
	Spinner: () => Spinner,
	useForm: () => useForm
});
var Button = defineComponent({
	name: "Button",
	props: {
		as: {
			type: [String, Object],
			default: "button"
		},
		variant: {
			type: String,
			default: "primary"
		},
		size: {
			type: String,
			default: "md"
		},
		disabled: {
			type: Boolean,
			default: false
		},
		loading: {
			type: Boolean,
			default: false
		},
		fullWidth: {
			type: Boolean,
			default: false
		},
		type: {
			type: String,
			default: "button"
		}
	},
	emits: ["click"],
	setup(props, { slots, emit, attrs }) {
		return () => {
			const controller = new ButtonController({
				variant: props.variant,
				size: props.size,
				disabled: props.disabled,
				loading: props.loading,
				fullWidth: props.fullWidth
			});
			const handleClick = (event) => {
				if (props.disabled || props.loading) {
					event.preventDefault();
					return;
				}
				emit("click", event);
			};
			const tag = props.as;
			const isNativeButton = tag === "button";
			return h(tag, {
				type: isNativeButton ? props.type : void 0,
				class: [controller.getClassNames(), attrs.class],
				disabled: isNativeButton ? props.disabled || props.loading : void 0,
				"data-disabled": props.disabled || props.loading ? "true" : void 0,
				...controller.getAriaAttributes(),
				onClick: handleClick
			}, [props.loading ? h("span", {
				class: "ui-button__spinner",
				"aria-hidden": "true"
			}) : null, slots.default ? slots.default() : null]);
		};
	}
});
var Input = defineComponent({
	name: "Input",
	props: {
		modelValue: {
			type: [String, Number],
			default: void 0
		},
		value: {
			type: [String, Number],
			default: void 0
		},
		defaultValue: {
			type: [String, Number],
			default: void 0
		},
		variant: {
			type: String,
			default: "default"
		},
		size: {
			type: String,
			default: "md"
		},
		disabled: {
			type: Boolean,
			default: false
		},
		readOnly: {
			type: Boolean,
			default: false
		},
		required: {
			type: Boolean,
			default: false
		},
		type: {
			type: String,
			default: "text"
		}
	},
	emits: [
		"update:modelValue",
		"update:value",
		"valueChange",
		"input",
		"change"
	],
	setup(props, { slots, emit, attrs }) {
		return () => {
			const activeValue = props.modelValue ?? props.value ?? props.defaultValue;
			const controller = new InputController({
				variant: props.variant,
				size: props.size,
				disabled: props.disabled,
				readOnly: props.readOnly,
				required: props.required
			});
			const handleInput = (event) => {
				const val = event.target.value;
				emit("update:modelValue", val);
				emit("update:value", val);
				emit("valueChange", val);
				emit("input", event);
			};
			const handleChange = (event) => {
				emit("change", event);
			};
			return h("div", { class: [controller.getContainerClasses(), attrs.class] }, [
				slots.prefix ? h("span", { class: "ui-input__prefix" }, slots.prefix()) : null,
				h("input", {
					type: props.type,
					class: controller.getInputClasses(),
					value: activeValue,
					disabled: props.disabled,
					readonly: props.readOnly,
					required: props.required,
					onInput: handleInput,
					onChange: handleChange,
					...controller.getAriaAttributes()
				}),
				slots.suffix ? h("span", { class: "ui-input__suffix" }, slots.suffix()) : null
			]);
		};
	}
});
var Checkbox = defineComponent({
	name: "Checkbox",
	props: {
		checked: {
			type: Boolean,
			default: void 0
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		defaultChecked: {
			type: Boolean,
			default: false
		},
		indeterminate: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		required: {
			type: Boolean,
			default: false
		},
		label: {
			type: String,
			default: void 0
		},
		name: {
			type: String,
			default: void 0
		},
		value: {
			type: [String, Number],
			default: void 0
		}
	},
	emits: [
		"update:checked",
		"update:modelValue",
		"checkedChange",
		"change"
	],
	setup(props, { emit, attrs, expose }) {
		const inputRef = ref(null);
		expose({ input: inputRef });
		const internalChecked = ref(props.defaultChecked);
		const getActiveChecked = () => {
			if (props.modelValue !== void 0) return props.modelValue;
			if (props.checked !== void 0) return props.checked;
			return internalChecked.value;
		};
		watch(() => props.indeterminate, (val) => {
			if (inputRef.value) inputRef.value.indeterminate = val;
		}, { immediate: true });
		const handleChange = (event) => {
			if (props.disabled) {
				event.preventDefault();
				return;
			}
			const newChecked = event.target.checked;
			internalChecked.value = newChecked;
			emit("update:modelValue", newChecked);
			emit("update:checked", newChecked);
			emit("checkedChange", newChecked);
			emit("change", event);
		};
		return () => {
			const isChecked = getActiveChecked();
			const controller = new CheckboxController({
				checked: isChecked,
				defaultChecked: props.defaultChecked,
				indeterminate: props.indeterminate,
				disabled: props.disabled,
				required: props.required
			});
			const checkboxMarkup = h("div", { class: [controller.getClassNames(), attrs.class] }, [h("input", {
				ref: inputRef,
				type: "checkbox",
				name: props.name,
				value: props.value,
				checked: isChecked,
				disabled: props.disabled,
				required: props.required,
				class: controller.getInputClasses(),
				onChange: handleChange,
				...controller.getAriaAttributes()
			}), h("span", { class: controller.getIndicatorClasses() }, [props.indeterminate ? h("svg", {
				class: "ui-checkbox-icon",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3"
			}, [h("line", {
				x1: "5",
				y1: "12",
				x2: "19",
				y2: "12"
			})]) : null, !props.indeterminate && isChecked ? h("svg", {
				class: "ui-checkbox-icon",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, [h("polyline", { points: "20 6 9 17 4 12" })]) : null])]);
			if (props.label) return h("label", { class: ["ui-checkbox-label-wrapper", props.disabled ? "ui-checkbox-label-wrapper--disabled" : ""] }, [checkboxMarkup, h("span", { class: "ui-checkbox-label-text" }, props.label)]);
			return checkboxMarkup;
		};
	}
});
var RadioGroupKey = /* @__PURE__ */ Symbol("RadioGroupContext");
var Radio = defineComponent({
	name: "Radio",
	props: {
		value: {
			type: [String, Number],
			default: void 0
		},
		checked: {
			type: Boolean,
			default: void 0
		},
		defaultChecked: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		required: {
			type: Boolean,
			default: false
		},
		label: {
			type: String,
			default: void 0
		}
	},
	emits: ["update:checked", "change"],
	setup(props, { slots, emit, attrs }) {
		const groupContext = inject(RadioGroupKey, null);
		return () => {
			const groupName = groupContext?.name.value;
			const strValue = props.value !== void 0 ? String(props.value) : "";
			const isChecked = groupContext ? groupContext.value.value === strValue : props.checked ?? props.defaultChecked;
			const isDisabled = (groupContext?.disabled.value ?? false) || props.disabled;
			const isRequired = (groupContext?.required.value ?? false) || props.required;
			const controller = new RadioController({
				value: strValue,
				checked: isChecked,
				disabled: isDisabled,
				required: isRequired,
				name: groupName
			});
			const handleChange = (event) => {
				if (isDisabled) {
					event.preventDefault();
					return;
				}
				emit("update:checked", true);
				emit("change", event);
				if (groupContext && strValue !== "") groupContext.onChange(strValue);
			};
			const radioMarkup = h("div", { class: [controller.getClassNames(), attrs.class] }, [h("input", {
				type: "radio",
				name: groupName,
				value: props.value,
				checked: isChecked,
				disabled: isDisabled,
				required: isRequired,
				class: controller.getInputClasses(),
				onChange: handleChange,
				...controller.getAriaAttributes()
			}), h("span", { class: controller.getIndicatorClasses() })]);
			const labelContent = slots.default ? slots.default() : props.label;
			if (labelContent) return h("label", { class: ["ui-radio-label-wrapper", isDisabled ? "ui-radio-label-wrapper--disabled" : ""] }, [radioMarkup, h("span", { class: "ui-radio-label-text" }, labelContent)]);
			return radioMarkup;
		};
	}
});
var FieldGroupKey = /* @__PURE__ */ Symbol("FieldGroupContext");
var FieldGroup = defineComponent({
	name: "FieldGroup",
	props: {
		disabled: {
			type: Boolean,
			default: false
		},
		required: {
			type: Boolean,
			default: false
		}
	},
	setup(props, { slots, attrs }) {
		provide(FieldGroupKey, {
			disabled: computed(() => props.disabled),
			required: computed(() => props.required)
		});
		return () => {
			const controller = new FieldGroupController({
				disabled: props.disabled,
				required: props.required
			});
			return h("div", {
				class: [controller.getContainerClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, slots.default?.());
		};
	}
});
var Field = defineComponent({
	name: "Field",
	props: {
		label: {
			type: String,
			default: void 0
		},
		helperText: {
			type: String,
			default: void 0
		},
		error: {
			type: String,
			default: void 0
		},
		required: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	setup(props, { slots, attrs }) {
		const groupContext = inject(FieldGroupKey, null);
		const isRequired = computed(() => props.required || (groupContext?.required.value ?? false));
		const isDisabled = computed(() => props.disabled || (groupContext?.disabled.value ?? false));
		return () => {
			const controller = new FieldController({
				label: props.label,
				helperText: props.helperText,
				error: props.error,
				required: isRequired.value,
				disabled: isDisabled.value
			});
			return h("div", {
				class: [controller.getContainerClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [
				props.label ? h("label", { class: controller.getLabelClasses() }, [props.label, isRequired.value ? h("span", {
					class: "ui-field__required-indicator",
					"aria-hidden": "true"
				}, "*") : null]) : null,
				slots.default ? slots.default() : null,
				props.error ? h("p", { class: controller.getErrorTextClasses() }, props.error) : null,
				!props.error && props.helperText ? h("p", { class: controller.getHelperTextClasses() }, props.helperText) : null
			]);
		};
	}
});
var FormSymbol = /* @__PURE__ */ Symbol("EvaraForm");
var FormItemSymbol = /* @__PURE__ */ Symbol("EvaraFormItem");
function useForm(options) {
	const form = new FormController(options);
	const state = ref({
		values: form.getValues(),
		errors: form.getErrors(),
		touched: form.getTouched(),
		isSubmitting: form.getIsSubmitting()
	});
	form.subscribe(() => {
		state.value = {
			values: { ...form.getValues() },
			errors: { ...form.getErrors() },
			touched: { ...form.getTouched() },
			isSubmitting: form.getIsSubmitting()
		};
	});
	return {
		form,
		state
	};
}
var FormComponent = defineComponent({
	name: "Form",
	props: { form: {
		type: Object,
		required: true
	} },
	emits: ["submit"],
	setup(props, { slots, emit }) {
		provide(FormSymbol, props.form);
		const handleSubmit = (e) => {
			e.preventDefault();
			props.form.handleSubmit().then(() => {
				emit("submit", props.form.getValues());
			});
		};
		return () => h("form", {
			class: "ui-form",
			onSubmit: handleSubmit
		}, slots.default ? slots.default() : []);
	}
});
var FormField = defineComponent({
	name: "FormField",
	props: { name: {
		type: String,
		required: true
	} },
	setup(props, { slots }) {
		const form = inject(FormSymbol);
		if (!form) throw new Error("Form context not found");
		const value = ref(form.getValue(props.name));
		const error = ref(form.getFieldError(props.name));
		const isTouched = ref(form.isFieldTouched(props.name));
		form.subscribe(() => {
			value.value = form.getValue(props.name) ?? void 0;
			error.value = form.getFieldError(props.name);
			isTouched.value = form.isFieldTouched(props.name);
		});
		const onChange = (val) => {
			const rawVal = val instanceof Event && val.target ? val.target.value : val;
			form.setFieldValue(props.name, rawVal);
		};
		const onBlur = () => {
			form.setFieldTouched(props.name, true);
		};
		provide(FormItemSymbol, {
			id: props.name,
			name: props.name,
			error,
			isTouched
		});
		return () => slots.default ? slots.default({
			value: value.value,
			onChange,
			onBlur,
			error: error.value,
			isTouched: isTouched.value
		}) : [];
	}
});
var FormItem = defineComponent({
	name: "FormItem",
	setup(_, { slots }) {
		const existing = inject(FormItemSymbol, null);
		const itemId = existing?.id ?? `evara-form-item-${Math.random().toString(36).substring(2, 9)}`;
		provide(FormItemSymbol, existing ?? { id: itemId });
		return () => h("div", { class: "ui-form-item" }, slots.default ? slots.default() : []);
	}
});
var FormLabel = defineComponent({
	name: "FormLabel",
	setup(_, { slots }) {
		const itemCtx = inject(FormItemSymbol, null);
		const labelProps = new FormFieldController({
			name: itemCtx?.id ?? "",
			itemId: itemCtx?.id
		}).getLabelProps();
		return () => h("label", {
			for: labelProps.htmlFor,
			class: ["ui-form-label", itemCtx?.error?.value ? "ui-form-label--error" : ""]
		}, slots.default ? slots.default() : []);
	}
});
var FormControl = defineComponent({
	name: "FormControl",
	setup(_, { slots }) {
		const itemCtx = inject(FormItemSymbol, null);
		const ariaProps = new FormFieldController({
			name: itemCtx?.id ?? "",
			itemId: itemCtx?.id
		}).getControlAriaAttributes(Boolean(itemCtx?.error?.value), true);
		return () => h("div", {
			class: "ui-form-control",
			id: ariaProps.id,
			"aria-invalid": ariaProps["aria-invalid"],
			"aria-describedby": ariaProps["aria-describedby"]
		}, slots.default ? slots.default() : []);
	}
});
var FormDescription = defineComponent({
	name: "FormDescription",
	setup(_, { slots }) {
		const itemCtx = inject(FormItemSymbol, null);
		const fieldController = new FormFieldController({
			name: itemCtx?.id ?? "",
			itemId: itemCtx?.id
		});
		return () => h("p", {
			id: fieldController.getDescriptionId(),
			class: "ui-form-description"
		}, slots.default ? slots.default() : []);
	}
});
var FormMessage = defineComponent({
	name: "FormMessage",
	setup(_, { slots }) {
		const itemCtx = inject(FormItemSymbol, null);
		const fieldController = new FormFieldController({
			name: itemCtx?.id ?? "",
			itemId: itemCtx?.id
		});
		return () => {
			const msg = slots.default ? slots.default() : itemCtx?.error?.value;
			if (!msg) return null;
			return h("p", {
				id: fieldController.getMessageId(),
				role: "alert",
				class: "ui-form-message"
			}, msg);
		};
	}
});
var Form = Object.assign(FormComponent, {
	Field: FormField,
	Item: FormItem,
	Label: FormLabel,
	Control: FormControl,
	Description: FormDescription,
	Message: FormMessage
});
var InputGroup = defineComponent({
	name: "InputGroup",
	props: {
		size: {
			type: String,
			default: "md"
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	setup(props, { slots, attrs }) {
		return () => {
			const controller = new InputGroupController({
				size: props.size,
				disabled: props.disabled
			});
			return h("div", {
				class: [controller.getContainerClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, slots.default?.());
		};
	}
});
var InputOTP = defineComponent({
	name: "InputOTP",
	props: {
		length: {
			type: Number,
			default: 6
		},
		value: {
			type: String,
			default: void 0
		},
		modelValue: {
			type: String,
			default: void 0
		},
		defaultValue: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "md"
		},
		disabled: {
			type: Boolean,
			default: false
		},
		autoFocus: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"update:modelValue",
		"update:value",
		"change"
	],
	setup(props, { emit, attrs }) {
		const internalValue = ref(props.defaultValue);
		const focusedIndex = ref(0);
		const inputRefs = ref([]);
		const getActiveValue = () => {
			if (props.modelValue !== void 0) return props.modelValue;
			if (props.value !== void 0) return props.value;
			return internalValue.value;
		};
		const handleChange = (index, newValue) => {
			const newValueArray = getActiveValue().split("");
			newValueArray[index] = newValue;
			const newOTP = newValueArray.join("");
			if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newOTP;
			emit("update:modelValue", newOTP);
			emit("update:value", newOTP);
			emit("change", newOTP);
			if (newValue && index < props.length - 1) inputRefs.value[index + 1]?.focus();
		};
		const handleKeyDown = (index, event, controller) => {
			const currentValue = getActiveValue();
			controller.handleKeyDown(event, index, currentValue);
			const key = event.key;
			if (key === "Backspace") {
				event.preventDefault();
				handleChange(index, "");
				if (index > 0) inputRefs.value[index - 1]?.focus();
			} else if (key === "ArrowLeft" && index > 0) inputRefs.value[index - 1]?.focus();
			else if (key === "ArrowRight" && index < props.length - 1) inputRefs.value[index + 1]?.focus();
		};
		const handlePaste = (event, controller) => {
			event.preventDefault();
			const pastedData = controller.handlePaste(event, props.length);
			if (pastedData) {
				const newValueArray = getActiveValue().split("");
				for (let i = 0; i < pastedData.length; i++) if (i < props.length) newValueArray[i] = pastedData[i];
				const newOTP = newValueArray.join("");
				if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newOTP;
				emit("update:modelValue", newOTP);
				emit("update:value", newOTP);
				emit("change", newOTP);
				const nextEmptyIndex = pastedData.length < props.length ? pastedData.length : props.length - 1;
				inputRefs.value[nextEmptyIndex]?.focus();
			}
		};
		return () => {
			const currentValue = getActiveValue();
			const controller = new InputOTPController({
				length: props.length,
				value: currentValue,
				size: props.size,
				disabled: props.disabled,
				autoFocus: props.autoFocus
			});
			return h("div", {
				class: [controller.getContainerClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, Array.from({ length: props.length }).map((_, index) => h("input", {
				key: index,
				ref: (el) => {
					inputRefs.value[index] = el;
				},
				type: "text",
				inputmode: "numeric",
				pattern: "[0-9]*",
				maxlength: 1,
				class: controller.getInputClasses(index),
				value: currentValue[index] || "",
				onInput: (e) => {
					const val = e.target.value;
					if (val === "" || /^\d$/.test(val)) handleChange(index, val);
				},
				onKeydown: (e) => {
					handleKeyDown(index, e, controller);
				},
				onPaste: (e) => {
					handlePaste(e, controller);
				},
				onFocus: () => {
					focusedIndex.value = index;
				},
				disabled: props.disabled,
				autofocus: props.autoFocus && index === 0,
				"aria-label": `Digit ${index + 1}`,
				"aria-current": focusedIndex.value === index ? "true" : void 0
			})));
		};
	}
});
var CardComponent = defineComponent({
	name: "Card",
	props: {
		variant: {
			type: String,
			default: "default"
		},
		elevation: {
			type: String,
			default: "md"
		}
	},
	setup(props, { slots, attrs }) {
		return () => {
			const controller = new CardController({
				variant: props.variant,
				elevation: props.elevation
			});
			return h("div", {
				class: [controller.getCardClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, slots.default?.());
		};
	}
});
var CardHeader = defineComponent({
	name: "CardHeader",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-card__header", attrs.class] }, slots.default?.());
	}
});
var CardBody = defineComponent({
	name: "CardBody",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-card__body", attrs.class] }, slots.default?.());
	}
});
var CardFooter = defineComponent({
	name: "CardFooter",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-card__footer", attrs.class] }, slots.default?.());
	}
});
var Card = Object.assign(CardComponent, {
	Header: CardHeader,
	Body: CardBody,
	Footer: CardFooter
});
var Separator = defineComponent({
	name: "Separator",
	props: {
		orientation: {
			type: String,
			default: "horizontal"
		},
		color: {
			type: String,
			default: "default"
		}
	},
	setup(props, { attrs }) {
		return () => {
			const controller = new SeparatorController({
				orientation: props.orientation,
				color: props.color
			});
			return h("div", {
				class: [controller.getSeparatorClasses(), attrs.class],
				...controller.getAriaAttributes()
			});
		};
	}
});
var Avatar = defineComponent({
	name: "Avatar",
	props: {
		src: {
			type: String,
			default: void 0
		},
		alt: {
			type: String,
			default: void 0
		},
		initials: {
			type: String,
			default: void 0
		},
		size: {
			type: String,
			default: "md"
		},
		status: {
			type: String,
			default: void 0
		}
	},
	setup(props, { attrs }) {
		return () => {
			const controller = new AvatarController({
				src: props.src,
				alt: props.alt,
				initials: props.initials,
				size: props.size,
				status: props.status
			});
			return h("div", {
				class: [controller.getAvatarClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [
				controller.hasImage() ? h("img", {
					src: props.src,
					alt: props.alt,
					class: controller.getImageClasses()
				}) : null,
				!controller.hasImage() && controller.hasInitials() ? h("span", { class: controller.getInitialsClasses() }, props.initials) : null,
				controller.hasStatus() ? h("span", {
					class: controller.getStatusIndicatorClasses(),
					title: props.status,
					"aria-label": `Status: ${props.status ?? ""}`
				}) : null
			]);
		};
	}
});
var Badge = defineComponent({
	name: "Badge",
	props: {
		color: {
			type: String,
			default: void 0
		},
		variant: {
			type: String,
			default: void 0
		},
		size: {
			type: String,
			default: "sm"
		},
		position: {
			type: String,
			default: void 0
		}
	},
	setup(props, { slots, attrs }) {
		return () => {
			const controller = new BadgeController({
				color: props.color ?? props.variant ?? "default",
				size: props.size,
				position: props.position
			});
			return h("span", {
				class: [controller.getBadgeClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, slots.default?.());
		};
	}
});
var Alert = defineComponent({
	name: "Alert",
	props: {
		variant: {
			type: String,
			default: "info"
		},
		dismissible: {
			type: Boolean,
			default: false
		},
		showIcon: {
			type: Boolean,
			default: false
		}
	},
	emits: ["dismiss"],
	setup(props, { slots, emit, attrs }) {
		const isVisible = ref(true);
		const handleDismiss = () => {
			isVisible.value = false;
			emit("dismiss");
		};
		const getIconForVariant = (alertVariant = "info") => {
			const icons = {
				info: "ℹ️",
				success: "✓",
				warning: "⚠",
				danger: "✕"
			};
			return icons[alertVariant] ?? icons.info;
		};
		return () => {
			if (!isVisible.value) return null;
			const controller = new AlertController({
				variant: props.variant,
				dismissible: props.dismissible,
				showIcon: props.showIcon
			});
			return h("div", {
				class: [controller.getAlertClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [
				controller.shouldShowIcon() ? h("span", { class: controller.getIconClasses() }, getIconForVariant(props.variant)) : null,
				h("div", { class: controller.getContentClasses() }, slots.default?.()),
				controller.isDismissible() ? h("button", {
					type: "button",
					class: controller.getCloseButtonClasses(),
					onClick: handleDismiss,
					"aria-label": "Close"
				}, "✕") : null
			]);
		};
	}
});
var ProgressBar = defineComponent({
	name: "ProgressBar",
	props: {
		value: {
			type: Number,
			default: 0
		},
		indeterminate: {
			type: Boolean,
			default: false
		},
		size: {
			type: String,
			default: "md"
		},
		color: {
			type: String,
			default: "default"
		}
	},
	setup(props, { attrs }) {
		return () => {
			const controller = new ProgressBarController({
				value: props.value,
				indeterminate: props.indeterminate,
				size: props.size,
				color: props.color
			});
			return h("div", {
				class: [controller.getProgressBarClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [h("div", {
				class: controller.getFillClasses(),
				style: controller.getFillStyle()
			})]);
		};
	}
});
var Skeleton = defineComponent({
	name: "Skeleton",
	props: {
		shape: {
			type: String,
			default: "text"
		},
		animated: {
			type: Boolean,
			default: true
		}
	},
	setup(props, { attrs }) {
		return () => {
			const controller = new SkeletonController({
				shape: props.shape,
				animated: props.animated
			});
			return h("div", {
				class: [controller.getSkeletonClasses(), attrs.class],
				...controller.getAriaAttributes()
			});
		};
	}
});
var Spinner = defineComponent({
	name: "Spinner",
	props: {
		size: {
			type: String,
			default: "md"
		},
		color: {
			type: String,
			default: "default"
		}
	},
	setup(props, { attrs }) {
		return () => {
			const controller = new SpinnerController({
				size: props.size,
				color: props.color
			});
			return h("div", {
				class: [controller.getSpinnerClasses(), attrs.class],
				...controller.getAriaAttributes()
			});
		};
	}
});
var Breadcrumb = defineComponent({
	name: "Breadcrumb",
	props: {
		items: {
			type: Array,
			required: true
		},
		separator: {
			type: String,
			default: "/"
		}
	},
	setup(props, { attrs }) {
		return () => {
			const controller = new BreadcrumbController({
				items: props.items,
				separator: props.separator
			});
			return h("nav", {
				class: [controller.getBreadcrumbClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [h("ol", { class: controller.getListClasses() }, controller.getItems().map((item, index) => {
				const isLast = index === controller.getItems().length - 1;
				const isCurrent = item.current ?? isLast;
				return h("li", {
					key: index,
					class: controller.getItemClasses(isCurrent)
				}, [item.href && !isCurrent ? h("a", {
					href: item.href,
					class: controller.getLinkClasses()
				}, item.label) : h("span", { class: controller.getCurrentClasses() }, item.label), !isLast ? h("span", { class: controller.getSeparatorClasses() }, controller.getSeparator()) : null]);
			}))]);
		};
	}
});
var Pagination = defineComponent({
	name: "Pagination",
	props: {
		currentPage: {
			type: Number,
			required: true
		},
		totalPages: {
			type: Number,
			required: true
		},
		itemsPerPage: {
			type: Number,
			default: void 0
		},
		totalItems: {
			type: Number,
			default: void 0
		},
		size: {
			type: String,
			default: "md"
		}
	},
	emits: [
		"pageChange",
		"update:currentPage",
		"itemsPerPageChange"
	],
	setup(props, { emit, attrs }) {
		const handlePageChange = (page) => {
			if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
				emit("pageChange", page);
				emit("update:currentPage", page);
			}
		};
		return () => {
			const controller = new PaginationController({
				currentPage: props.currentPage,
				totalPages: props.totalPages,
				itemsPerPage: props.itemsPerPage,
				totalItems: props.totalItems,
				size: props.size
			});
			const handlePrev = () => {
				if (controller.canGoToPrev()) handlePageChange(props.currentPage - 1);
			};
			const handleNext = () => {
				if (controller.canGoToNext()) handlePageChange(props.currentPage + 1);
			};
			return h("nav", {
				class: [controller.getPaginationClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [h("ul", { class: controller.getListClasses() }, [
				h("li", { class: controller.getItemClasses(false, !controller.canGoToPrev()) }, [h("button", {
					type: "button",
					class: controller.getLinkClasses(),
					onClick: handlePrev,
					disabled: !controller.canGoToPrev(),
					"aria-label": "Previous page"
				}, "‹")]),
				...controller.getVisiblePages().map((page, index) => {
					if (page === -1) return h("li", {
						key: `ellipsis-${index}`,
						class: controller.getItemClasses(false, true)
					}, [h("span", { class: controller.getLinkClasses() }, "...")]);
					return h("li", {
						key: page,
						class: controller.getItemClasses(page === props.currentPage, false)
					}, [h("button", {
						type: "button",
						class: controller.getLinkClasses(),
						onClick: () => {
							handlePageChange(page);
						},
						"aria-label": `Page ${page}`,
						"aria-current": page === props.currentPage ? "page" : void 0
					}, page)]);
				}),
				h("li", { class: controller.getItemClasses(false, !controller.canGoToNext()) }, [h("button", {
					type: "button",
					class: controller.getLinkClasses(),
					onClick: handleNext,
					disabled: !controller.canGoToNext(),
					"aria-label": "Next page"
				}, "›")])
			]), props.totalItems && props.itemsPerPage ? h("div", { class: controller.getInfoClasses() }, `Showing ${(props.currentPage - 1) * props.itemsPerPage + 1} to ${Math.min(props.currentPage * props.itemsPerPage, props.totalItems)} of ${props.totalItems} items`) : null]);
		};
	}
});
var DialogKey = /* @__PURE__ */ Symbol("DialogContext");
var DialogComponent = defineComponent({
	name: "Dialog",
	props: {
		open: {
			type: Boolean,
			default: false
		},
		closeOnEscape: {
			type: Boolean,
			default: true
		},
		closeOnOverlayClick: {
			type: Boolean,
			default: true
		},
		trapFocus: {
			type: Boolean,
			default: true
		}
	},
	emits: [
		"update:open",
		"openChange",
		"close"
	],
	setup(props, { slots, emit, attrs }) {
		const dialogRef = ref(null);
		const previousActiveElement = ref(null);
		const handleClose = () => {
			emit("update:open", false);
			emit("openChange", false);
			emit("close");
		};
		const setOpen = (val) => {
			emit("update:open", val);
			emit("openChange", val);
			if (!val) emit("close");
		};
		provide(DialogKey, {
			open: props.open,
			close: handleClose,
			setOpen
		});
		watch(() => props.open, (newOpen) => {
			if (newOpen) {
				previousActiveElement.value = (void 0).activeElement;
				setTimeout(() => dialogRef.value?.focus(), 0);
			} else previousActiveElement.value?.focus();
		}, { immediate: true });
		const handleOverlayClick = (event) => {
			const controller = new DialogController({
				open: props.open,
				closeOnEscape: props.closeOnEscape,
				closeOnOverlayClick: props.closeOnOverlayClick,
				trapFocus: props.trapFocus
			});
			if (event.target === event.currentTarget && controller.shouldCloseOnOverlayClick()) handleClose();
		};
		return () => {
			if (!props.open) return null;
			const controller = new DialogController({
				open: props.open,
				closeOnEscape: props.closeOnEscape,
				closeOnOverlayClick: props.closeOnOverlayClick,
				trapFocus: props.trapFocus
			});
			return h("div", {
				class: controller.getOverlayClasses(),
				onClick: handleOverlayClick,
				...controller.getDataAttributes()
			}, [h("div", {
				ref: dialogRef,
				class: [controller.getDialogClasses(), attrs.class],
				...controller.getAriaAttributes(),
				...controller.getDataAttributes(),
				tabindex: -1
			}, slots.default?.())]);
		};
	}
});
var DialogRoot = defineComponent({
	name: "DialogRoot",
	props: { open: {
		type: Boolean,
		default: false
	} },
	emits: ["update:open", "openChange"],
	setup(props, { slots, emit }) {
		const handleClose = () => {
			emit("update:open", false);
			emit("openChange", false);
		};
		const setOpen = (val) => {
			emit("update:open", val);
			emit("openChange", val);
		};
		provide(DialogKey, {
			open: props.open,
			close: handleClose,
			setOpen
		});
		return () => slots.default ? slots.default() : null;
	}
});
var DialogTrigger = defineComponent({
	name: "DialogTrigger",
	setup(_, { slots, attrs }) {
		const context = inject(DialogKey, null);
		return () => h("button", {
			type: "button",
			class: ["ui-dialog__trigger", attrs.class],
			onClick: () => context?.setOpen(true)
		}, slots.default?.());
	}
});
var DialogOverlay = defineComponent({
	name: "DialogOverlay",
	setup(_, { slots, attrs }) {
		const context = inject(DialogKey, null);
		if (!context?.open) return () => null;
		const controller = new DialogController({ open: true });
		return () => h("div", {
			class: [controller.getOverlayClasses(), attrs.class],
			onClick: () => {
				context.close();
			},
			...controller.getDataAttributes()
		}, slots.default?.());
	}
});
var DialogContent = defineComponent({
	name: "DialogContent",
	setup(_, { slots, attrs }) {
		if (!inject(DialogKey, null)?.open) return () => null;
		const controller = new DialogController({ open: true });
		return () => h("div", {
			class: [controller.getDialogClasses(), attrs.class],
			...controller.getAriaAttributes(),
			...controller.getDataAttributes(),
			tabindex: -1
		}, slots.default?.());
	}
});
var DialogHeader = defineComponent({
	name: "DialogHeader",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-dialog__header", attrs.class] }, slots.default?.());
	}
});
var DialogBody = defineComponent({
	name: "DialogBody",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-dialog__body", attrs.class] }, slots.default?.());
	}
});
var DialogFooter = defineComponent({
	name: "DialogFooter",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-dialog__footer", attrs.class] }, slots.default?.());
	}
});
var DialogTitle = defineComponent({
	name: "DialogTitle",
	setup(_, { slots, attrs }) {
		return () => h("h2", { class: ["ui-dialog__title", attrs.class] }, slots.default?.());
	}
});
var DialogDescription = defineComponent({
	name: "DialogDescription",
	setup(_, { slots, attrs }) {
		return () => h("p", { class: ["ui-dialog__description", attrs.class] }, slots.default?.());
	}
});
var DialogClose = defineComponent({
	name: "DialogClose",
	emits: ["click"],
	setup(_, { slots, attrs, emit }) {
		const context = inject(DialogKey, {
			open: false,
			close: () => {},
			setOpen: () => {}
		});
		return () => h("button", {
			type: "button",
			class: ["ui-dialog__close-button", attrs.class],
			"aria-label": "Close",
			onClick: (e) => {
				emit("click", e);
				if (!e.defaultPrevented) context.close();
			}
		}, slots.default?.() ?? "✕");
	}
});
var Dialog = Object.assign(DialogComponent, {
	Root: DialogRoot,
	Trigger: DialogTrigger,
	Overlay: DialogOverlay,
	Content: DialogContent,
	Header: DialogHeader,
	Body: DialogBody,
	Footer: DialogFooter,
	Title: DialogTitle,
	Description: DialogDescription,
	Close: DialogClose
});
var PopoverKey = /* @__PURE__ */ Symbol("PopoverContext");
var PopoverComponent = defineComponent({
	name: "Popover",
	props: {
		open: {
			type: Boolean,
			default: false
		},
		position: {
			type: String,
			default: "bottom"
		},
		closeOnClickOutside: {
			type: Boolean,
			default: true
		}
	},
	emits: [
		"update:open",
		"openChange",
		"close"
	],
	setup(props, { slots, emit, attrs }) {
		const popoverRef = ref(null);
		const triggerRef = ref(null);
		const internalOpen = ref(props.open);
		watch(() => props.open, (newVal) => {
			internalOpen.value = newVal;
		});
		const handleTriggerClick = () => {
			const newState = !internalOpen.value;
			internalOpen.value = newState;
			emit("update:open", newState);
			emit("openChange", newState);
			if (!newState) emit("close");
		};
		return () => {
			const controller = new PopoverController({
				open: internalOpen.value,
				position: props.position,
				closeOnClickOutside: props.closeOnClickOutside
			});
			const triggerMarkup = slots.trigger ? h("span", {
				ref: triggerRef,
				onClick: handleTriggerClick,
				style: { display: "inline-block" }
			}, slots.trigger()) : null;
			return h("div", { style: {
				position: "relative",
				display: "inline-block"
			} }, [triggerMarkup, internalOpen.value ? h("div", {
				ref: popoverRef,
				class: [controller.getPopoverClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, slots.default?.()) : null]);
		};
	}
});
var PopoverRoot = defineComponent({
	name: "PopoverRoot",
	props: { open: {
		type: Boolean,
		default: false
	} },
	emits: ["update:open", "openChange"],
	setup(props, { slots, emit }) {
		const setOpen = (val) => {
			emit("update:open", val);
			emit("openChange", val);
		};
		provide(PopoverKey, {
			open: props.open,
			setOpen
		});
		return () => slots.default ? slots.default() : null;
	}
});
var PopoverTrigger = defineComponent({
	name: "PopoverTrigger",
	setup(_, { slots, attrs }) {
		const context = inject(PopoverKey, null);
		return () => h("button", {
			type: "button",
			class: ["ui-popover__trigger", attrs.class],
			onClick: () => context?.setOpen(!context.open)
		}, slots.default?.());
	}
});
var PopoverContent = defineComponent({
	name: "PopoverContent",
	setup(_, { slots, attrs }) {
		return () => h("div", { class: ["ui-popover__content", attrs.class] }, slots.default?.());
	}
});
var PopoverClose = defineComponent({
	name: "PopoverClose",
	setup(_, { slots, attrs }) {
		const context = inject(PopoverKey, null);
		return () => h("button", {
			type: "button",
			class: ["ui-popover__close", attrs.class],
			onClick: () => context?.setOpen(false)
		}, slots.default?.() ?? "✕");
	}
});
var Popover = Object.assign(PopoverComponent, {
	Root: PopoverRoot,
	Trigger: PopoverTrigger,
	Content: PopoverContent,
	Close: PopoverClose
});
var AlertDialog = defineComponent({
	name: "AlertDialog",
	props: {
		open: {
			type: Boolean,
			default: false
		},
		title: {
			type: String,
			required: true
		},
		description: {
			type: String,
			required: true
		},
		confirmLabel: {
			type: String,
			default: "Confirm"
		},
		cancelLabel: {
			type: String,
			default: "Cancel"
		}
	},
	emits: [
		"update:open",
		"openChange",
		"close",
		"confirm",
		"cancel"
	],
	setup(props, { emit, attrs }) {
		const alertDialogRef = ref(null);
		const previousActiveElement = ref(null);
		const handleClose = () => {
			emit("update:open", false);
			emit("openChange", false);
			emit("close");
		};
		const handleConfirm = () => {
			emit("confirm");
			handleClose();
		};
		const handleCancel = () => {
			emit("cancel");
			handleClose();
		};
		watch(() => props.open, (newOpen) => {
			if (newOpen) {
				previousActiveElement.value = (void 0).activeElement;
				setTimeout(() => alertDialogRef.value?.focus(), 0);
			} else previousActiveElement.value?.focus();
		}, { immediate: true });
		const handleOverlayClick = (event) => {
			if (event.target === event.currentTarget) {
				emit("cancel");
				handleClose();
			}
		};
		return () => {
			if (!props.open) return null;
			const controller = new AlertDialogController({
				open: props.open,
				title: props.title,
				description: props.description,
				confirmLabel: props.confirmLabel,
				cancelLabel: props.cancelLabel
			});
			return h("div", {
				class: controller.getOverlayClasses(),
				onClick: handleOverlayClick
			}, [h("div", {
				ref: alertDialogRef,
				class: [controller.getAlertDialogClasses(), attrs.class],
				...controller.getAriaAttributes(),
				tabindex: -1
			}, [
				h("div", { class: controller.getHeaderClasses() }, [h("h2", {
					id: "alert-dialog-title",
					class: controller.getTitleClasses()
				}, controller.getTitle())]),
				h("div", { class: controller.getBodyClasses() }, [h("p", {
					id: "alert-dialog-description",
					class: controller.getDescriptionClasses()
				}, controller.getDescription())]),
				h("div", { class: controller.getFooterClasses() }, [h("button", {
					type: "button",
					class: controller.getCancelButtonClasses(),
					onClick: handleCancel
				}, controller.getCancelLabel()), h("button", {
					type: "button",
					class: controller.getConfirmButtonClasses(),
					onClick: handleConfirm
				}, controller.getConfirmLabel())])
			])]);
		};
	}
});
var ButtonGroup = defineComponent({
	name: "ButtonGroup",
	props: {
		orientation: {
			type: String,
			default: "horizontal"
		},
		size: {
			type: String,
			default: "md"
		}
	},
	setup(props, { slots, attrs }) {
		return () => {
			const controller = new ButtonGroupController({
				orientation: props.orientation,
				size: props.size
			});
			return h("div", {
				class: [controller.getButtonGroupClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, slots.default?.());
		};
	}
});
var Select = defineComponent({
	name: "Select",
	props: {
		options: {
			type: Array,
			required: true
		},
		value: {
			type: [String, Array],
			default: void 0
		},
		modelValue: {
			type: [String, Array],
			default: void 0
		},
		defaultValue: {
			type: [String, Array],
			default: void 0
		},
		multiple: {
			type: Boolean,
			default: false
		},
		searchable: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		placeholder: {
			type: String,
			default: "Select..."
		},
		size: {
			type: String,
			default: "md"
		}
	},
	emits: [
		"update:modelValue",
		"update:value",
		"change"
	],
	setup(props, { emit, attrs }) {
		const isOpen = ref(false);
		const highlightedIndex = ref(-1);
		const searchQuery = ref("");
		const internalValue = ref(props.defaultValue);
		const selectRef = ref(null);
		const dropdownRef = ref(null);
		const getActiveValue = () => {
			if (props.modelValue !== void 0) return props.modelValue;
			if (props.value !== void 0) return props.value;
			return internalValue.value;
		};
		const handleToggle = (controller) => {
			if (!controller.isDisabled()) {
				isOpen.value = !isOpen.value;
				searchQuery.value = "";
			}
		};
		const handleSelect = (option, controller) => {
			if (option.disabled) return;
			let newValue;
			const selectedValue = getActiveValue();
			if (controller.isMultiple()) {
				const currentValues = Array.isArray(selectedValue) ? selectedValue : [];
				if (currentValues.includes(option.value)) newValue = currentValues.filter((v) => v !== option.value);
				else newValue = [...currentValues, option.value];
			} else newValue = option.value;
			if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newValue;
			emit("update:modelValue", newValue);
			emit("update:value", newValue);
			emit("change", newValue);
			if (!controller.isMultiple()) isOpen.value = false;
		};
		return () => {
			const selectedValue = getActiveValue();
			const controller = new SelectController({
				options: props.options,
				value: selectedValue,
				defaultValue: props.defaultValue,
				multiple: props.multiple,
				searchable: props.searchable,
				disabled: props.disabled,
				placeholder: props.placeholder,
				size: props.size
			});
			const filteredOptions = controller.getOptions().filter((option) => option.label.toLowerCase().includes(searchQuery.value.toLowerCase()));
			const getSelectedLabel = () => {
				if (!selectedValue || Array.isArray(selectedValue) && selectedValue.length === 0) return props.placeholder;
				if (controller.isMultiple()) {
					const values = Array.isArray(selectedValue) ? selectedValue : [selectedValue];
					return controller.getOptions().filter((opt) => values.includes(opt.value)).map((opt) => opt.label).join(", ");
				}
				return controller.getOptions().find((opt) => opt.value === selectedValue)?.label ?? props.placeholder;
			};
			const handleKeyDown = (event) => {
				if (controller.isDisabled()) return;
				switch (event.key) {
					case "Enter":
					case " ":
						event.preventDefault();
						if (isOpen.value && highlightedIndex.value >= 0) {
							const opt = filteredOptions[highlightedIndex.value];
							handleSelect(opt, controller);
						} else handleToggle(controller);
						break;
					case "Escape":
						isOpen.value = false;
						break;
					case "ArrowDown":
						event.preventDefault();
						if (!isOpen.value) isOpen.value = true;
						else highlightedIndex.value = Math.min(highlightedIndex.value + 1, filteredOptions.length - 1);
						break;
					case "ArrowUp":
						event.preventDefault();
						highlightedIndex.value = Math.max(highlightedIndex.value - 1, 0);
				}
			};
			return h("div", {
				ref: selectRef,
				class: [controller.getSelectClasses(), attrs.class],
				onKeydown: handleKeyDown,
				...controller.getAriaAttributes()
			}, [h("div", {
				class: controller.getTriggerClasses(),
				onClick: () => {
					handleToggle(controller);
				},
				tabindex: controller.isDisabled() ? -1 : 0
			}, [h("span", getSelectedLabel()), h("span", { class: "ui-select__arrow" }, "▼")]), isOpen.value ? h("div", {
				ref: dropdownRef,
				class: controller.getDropdownClasses()
			}, [
				controller.isSearchable() ? h("input", {
					type: "text",
					class: controller.getSearchInputClasses(),
					placeholder: "Search...",
					value: searchQuery.value,
					onInput: (e) => {
						searchQuery.value = e.target.value;
					},
					onClick: (e) => {
						e.stopPropagation();
					},
					autofocus: true
				}) : null,
				filteredOptions.map((option, index) => {
					const isSelected = controller.isMultiple() ? Array.isArray(selectedValue) && selectedValue.includes(option.value) : selectedValue === option.value;
					return h("div", {
						key: option.value,
						class: controller.getOptionClasses(option, isSelected, index === highlightedIndex.value),
						onClick: () => {
							handleSelect(option, controller);
						},
						onMouseenter: () => {
							highlightedIndex.value = index;
						}
					}, [option.label, isSelected ? h("span", { class: "ui-select__check" }, "✓") : null]);
				}),
				filteredOptions.length === 0 ? h("div", { class: "ui-select__no-results" }, "No results found") : null
			]) : null]);
		};
	}
});
var DatePicker = defineComponent({
	name: "DatePicker",
	props: {
		value: {
			type: [Date, Object],
			default: void 0
		},
		modelValue: {
			type: [Date, Object],
			default: void 0
		},
		defaultValue: {
			type: [Date, Object],
			default: void 0
		},
		minDate: {
			type: Date,
			default: void 0
		},
		maxDate: {
			type: Date,
			default: void 0
		},
		range: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		placeholder: {
			type: String,
			default: "Select date..."
		},
		size: {
			type: String,
			default: "md"
		}
	},
	emits: [
		"update:modelValue",
		"update:value",
		"change"
	],
	setup(props, { emit, attrs }) {
		const isOpen = ref(false);
		const initialDate = props.value ?? props.modelValue ?? props.defaultValue;
		const currentMonth = ref(initialDate instanceof Date ? new Date(initialDate) : /* @__PURE__ */ new Date());
		const datePickerRef = ref(null);
		const calendarRef = ref(null);
		const getActiveValue = () => {
			if (props.modelValue !== void 0) return props.modelValue;
			if (props.value !== void 0) return props.value;
			return props.defaultValue;
		};
		const handleToggle = (controller) => {
			if (!controller.isDisabled()) isOpen.value = !isOpen.value;
		};
		const handleDateClick = (date, controller) => {
			if (controller.isDateDisabled(date)) return;
			let newValue;
			const selectedValue = getActiveValue();
			if (controller.isRange()) {
				const currentRange = selectedValue;
				if (!currentRange?.start) newValue = {
					start: date,
					end: null
				};
				else if (!currentRange.end) {
					if (date < currentRange.start) newValue = {
						start: date,
						end: currentRange.start
					};
					else newValue = {
						start: currentRange.start,
						end: date
					};
				} else newValue = {
					start: date,
					end: null
				};
			} else newValue = date;
			emit("update:modelValue", newValue);
			emit("update:value", newValue);
			emit("change", newValue);
			if (!controller.isRange()) isOpen.value = false;
		};
		const handlePreviousMonth = () => {
			currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() - 1);
		};
		const handleNextMonth = () => {
			currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() + 1);
		};
		const getDaysInMonth = (date) => {
			return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
		};
		const getFirstDayOfMonth = (date) => {
			return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
		};
		const formatDate = (date, controller) => {
			if (!date) return props.placeholder;
			if (controller.isRange()) {
				const rangeObj = date;
				if (!rangeObj.start) return props.placeholder;
				if (!rangeObj.end) return rangeObj.start.toLocaleDateString();
				return `${rangeObj.start.toLocaleDateString()} - ${rangeObj.end.toLocaleDateString()}`;
			}
			return date.toLocaleDateString();
		};
		return () => {
			const selectedValue = getActiveValue();
			const controller = new DatePickerController({
				value: selectedValue,
				defaultValue: props.defaultValue,
				minDate: props.minDate,
				maxDate: props.maxDate,
				range: props.range,
				disabled: props.disabled,
				placeholder: props.placeholder,
				size: props.size
			});
			const renderCalendar = () => {
				const daysInMonth = getDaysInMonth(currentMonth.value);
				const firstDay = getFirstDayOfMonth(currentMonth.value);
				const days = [];
				const dayNames = [
					"Su",
					"Mo",
					"Tu",
					"We",
					"Th",
					"Fr",
					"Sa"
				];
				for (let i = 0; i < firstDay; i++) days.push(h("div", {
					key: `empty-${i}`,
					class: "ui-date-picker__empty"
				}));
				for (let day = 1; day <= daysInMonth; day++) {
					const date = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth(), day);
					const isSelected = controller.isDateSelected(date);
					const isInRange = controller.isDateInRange(date);
					const isDisabled = controller.isDateDisabled(date);
					days.push(h("button", {
						key: day,
						type: "button",
						class: controller.getDateClasses(date, isSelected, isInRange, isDisabled),
						onClick: () => {
							handleDateClick(date, controller);
						},
						disabled: isDisabled
					}, day));
				}
				return h("div", { class: controller.getCalendarClasses() }, [
					h("div", { class: controller.getHeaderClasses() }, [
						h("button", {
							type: "button",
							class: controller.getNavigationClasses(),
							onClick: handlePreviousMonth
						}, "‹"),
						h("div", { class: controller.getMonthClasses() }, currentMonth.value.toLocaleDateString("en-US", { month: "long" })),
						h("div", { class: controller.getYearClasses() }, currentMonth.value.getFullYear()),
						h("button", {
							type: "button",
							class: controller.getNavigationClasses(),
							onClick: handleNextMonth
						}, "›")
					]),
					h("div", { class: controller.getDaysHeaderClasses() }, dayNames.map((day) => h("div", {
						key: day,
						class: controller.getDayClasses()
					}, day))),
					h("div", { class: "ui-date-picker__dates" }, days)
				]);
			};
			return h("div", {
				ref: datePickerRef,
				class: [controller.getDatePickerClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [h("div", {
				class: controller.getTriggerClasses(),
				onClick: () => {
					handleToggle(controller);
				},
				tabindex: controller.isDisabled() ? -1 : 0
			}, [h("span", formatDate(selectedValue, controller)), h("span", { class: "ui-date-picker__calendar-icon" }, "📅")]), isOpen.value ? h("div", {
				ref: calendarRef,
				class: "ui-date-picker__popover"
			}, renderCalendar()) : null]);
		};
	}
});
var Calendar = defineComponent({
	name: "Calendar",
	props: {
		value: {
			type: Date,
			default: void 0
		},
		modelValue: {
			type: Date,
			default: void 0
		},
		defaultValue: {
			type: Date,
			default: void 0
		},
		minDate: {
			type: Date,
			default: void 0
		},
		maxDate: {
			type: Date,
			default: void 0
		},
		disabledDates: {
			type: Array,
			default: void 0
		}
	},
	emits: [
		"update:modelValue",
		"update:value",
		"change"
	],
	setup(props, { emit, attrs }) {
		const initialDate = props.value ?? props.modelValue ?? props.defaultValue;
		const currentMonth = ref(initialDate ? new Date(initialDate) : /* @__PURE__ */ new Date());
		const getActiveValue = () => {
			if (props.modelValue !== void 0) return props.modelValue;
			return props.value;
		};
		const handleDateClick = (date, controller) => {
			if (controller.isDateDisabled(date)) return;
			emit("update:modelValue", date);
			emit("update:value", date);
			emit("change", date);
		};
		const handlePreviousMonth = () => {
			currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() - 1);
		};
		const handleNextMonth = () => {
			currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() + 1);
		};
		const getDaysInMonth = (date) => {
			return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
		};
		const getFirstDayOfMonth = (date) => {
			return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
		};
		return () => {
			const controller = new CalendarController({
				value: getActiveValue(),
				defaultValue: props.defaultValue,
				minDate: props.minDate,
				maxDate: props.maxDate,
				disabledDates: props.disabledDates
			});
			const daysInMonth = getDaysInMonth(currentMonth.value);
			const firstDay = getFirstDayOfMonth(currentMonth.value);
			const days = [];
			const dayNames = [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			];
			for (let i = 0; i < firstDay; i++) days.push(h("div", {
				key: `empty-${String(i)}`,
				class: "ui-calendar__empty"
			}));
			for (let day = 1; day <= daysInMonth; day++) {
				const date = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth(), day);
				const isSelected = controller.isDateSelected(date);
				const isToday = controller.isDateToday(date);
				const isDisabled = controller.isDateDisabled(date);
				days.push(h("button", {
					key: day,
					type: "button",
					class: controller.getDateClasses(date, isSelected, isToday, isDisabled),
					onClick: () => {
						handleDateClick(date, controller);
					},
					disabled: isDisabled,
					"aria-label": date.toLocaleDateString(),
					"aria-selected": isSelected
				}, day));
			}
			return h("div", {
				class: [controller.getCalendarClasses(), attrs.class],
				...controller.getAriaAttributes()
			}, [
				h("div", { class: controller.getHeaderClasses() }, [
					h("button", {
						type: "button",
						class: controller.getNavigationClasses(),
						onClick: handlePreviousMonth,
						"aria-label": "Previous month"
					}, "‹"),
					h("div", { class: controller.getMonthClasses() }, currentMonth.value.toLocaleDateString("en-US", { month: "long" })),
					h("div", { class: controller.getYearClasses() }, currentMonth.value.getFullYear()),
					h("button", {
						type: "button",
						class: controller.getNavigationClasses(),
						onClick: handleNextMonth,
						"aria-label": "Next month"
					}, "›")
				]),
				h("div", { class: controller.getDaysHeaderClasses() }, dayNames.map((day) => h("div", {
					key: day,
					class: controller.getDayClasses()
				}, day))),
				h("div", { class: "ui-calendar__dates" }, days)
			]);
		};
	}
});
var ContextMenu = defineComponent({
	name: "ContextMenu",
	props: {
		items: {
			type: Array,
			required: true
		},
		open: {
			type: Boolean,
			default: false
		},
		x: {
			type: Number,
			default: 0
		},
		y: {
			type: Number,
			default: 0
		}
	},
	emits: [
		"update:open",
		"openChange",
		"close"
	],
	setup(props, { emit, attrs }) {
		const contextMenuRef = ref(null);
		const handleClose = () => {
			emit("update:open", false);
			emit("openChange", false);
			emit("close");
		};
		const handleItemClick = (item) => {
			if (item.disabled) return;
			item.onClick?.();
			handleClose();
		};
		return () => {
			if (!props.open) return null;
			const controller = new ContextMenuController({
				items: props.items,
				open: props.open,
				x: props.x,
				y: props.y
			});
			const position = controller.getPosition();
			return h("div", {
				ref: contextMenuRef,
				class: [controller.getContextMenuClasses(), attrs.class],
				style: {
					position: "fixed",
					left: `${position.x}px`,
					top: `${position.y}px`
				},
				...controller.getAriaAttributes()
			}, controller.getItems().map((item, index) => h("div", {
				key: index,
				class: controller.getItemClasses(item.disabled ?? false, item.divider ?? false),
				onClick: () => {
					handleItemClick(item);
				},
				role: "menuitem",
				tabindex: item.disabled ? -1 : 0
			}, item.label)));
		};
	}
});
var Carousel = defineComponent({
	name: "Carousel",
	props: {
		autoplay: {
			type: Boolean,
			default: false
		},
		interval: {
			type: Number,
			default: 5e3
		},
		infinite: {
			type: Boolean,
			default: false
		},
		showArrows: {
			type: Boolean,
			default: true
		},
		showDots: {
			type: Boolean,
			default: true
		}
	},
	setup(props, { slots, attrs }) {
		const currentIndex = ref(0);
		const isPaused = ref(false);
		const trackRef = ref(null);
		const touchStartX = ref(0);
		const touchEndX = ref(0);
		let timer = null;
		const clearAutoTimer = () => {
			if (timer) {
				clearInterval(timer);
				timer = null;
			}
		};
		const startAutoTimer = (controller, slideCount) => {
			clearAutoTimer();
			if (!controller.isAutoplay() || isPaused.value || slideCount <= 1) return;
			timer = setInterval(() => {
				if (controller.isInfinite()) currentIndex.value = (currentIndex.value + 1) % slideCount;
				else currentIndex.value = Math.min(currentIndex.value + 1, slideCount - 1);
			}, controller.getInterval());
		};
		const handleTouchStart = (e) => {
			if (e.changedTouches.length > 0) touchStartX.value = e.changedTouches[0].screenX;
		};
		const handleTouchMove = (e) => {
			if (e.changedTouches.length > 0) touchEndX.value = e.changedTouches[0].screenX;
		};
		return () => {
			const childrenSlot = slots.default ? slots.default() : [];
			const slides = Array.isArray(childrenSlot) ? childrenSlot : [childrenSlot];
			const slideCount = slides.length;
			const controller = new CarouselController({
				autoplay: props.autoplay,
				interval: props.interval,
				infinite: props.infinite,
				showArrows: props.showArrows,
				showDots: props.showDots
			});
			startAutoTimer(controller, slideCount);
			const nextSlide = () => {
				if (controller.isInfinite()) currentIndex.value = (currentIndex.value + 1) % slideCount;
				else currentIndex.value = Math.min(currentIndex.value + 1, slideCount - 1);
			};
			const prevSlide = () => {
				if (controller.isInfinite()) currentIndex.value = (currentIndex.value - 1 + slideCount) % slideCount;
				else currentIndex.value = Math.max(currentIndex.value - 1, 0);
			};
			const goToSlide = (index) => {
				currentIndex.value = index;
			};
			const handleTouchEnd = () => {
				const diff = touchStartX.value - touchEndX.value;
				if (diff > 50) nextSlide();
				else if (diff < -50) prevSlide();
			};
			return h("div", {
				class: [controller.getCarouselClasses(), attrs.class],
				onMouseEnter: () => {
					isPaused.value = true;
				},
				onMouseLeave: () => {
					isPaused.value = false;
				},
				onTouchStart: handleTouchStart,
				onTouchMove: handleTouchMove,
				onTouchEnd: handleTouchEnd,
				...controller.getAriaAttributes()
			}, [
				h("div", {
					ref: trackRef,
					class: controller.getTrackClasses(),
					style: {
						transform: `translateX(-${currentIndex.value * 100}%)`,
						transition: "transform 0.5s ease-in-out"
					}
				}, slides.map((slide, index) => h("div", {
					key: index,
					class: controller.getSlideClasses()
				}, slide))),
				controller.showArrows() && slideCount > 1 ? [h("button", {
					type: "button",
					class: `${controller.getArrowClasses()} ${controller.getArrowPrevClasses()}`,
					onClick: prevSlide,
					"aria-label": "Previous slide"
				}, "‹"), h("button", {
					type: "button",
					class: `${controller.getArrowClasses()} ${controller.getArrowNextClasses()}`,
					onClick: nextSlide,
					"aria-label": "Next slide"
				}, "›")] : null,
				controller.showDots() && slideCount > 1 ? h("div", { class: controller.getDotsClasses() }, slides.map((_, index) => h("button", {
					key: index,
					type: "button",
					class: controller.getDotClasses(index === currentIndex.value),
					onClick: () => {
						goToSlide(index);
					},
					"aria-label": `Go to slide ${index + 1}`
				}))) : null
			]);
		};
	}
});
var Resizable = defineComponent({
	name: "Resizable",
	props: {
		width: {
			type: Number,
			default: 300
		},
		height: {
			type: Number,
			default: 200
		},
		minWidth: {
			type: Number,
			default: void 0
		},
		maxWidth: {
			type: Number,
			default: void 0
		},
		minHeight: {
			type: Number,
			default: void 0
		},
		maxHeight: {
			type: Number,
			default: void 0
		},
		handles: {
			type: Array,
			default: () => ["se"]
		}
	},
	emits: [
		"resize",
		"resizeStart",
		"resizeEnd",
		"update:width",
		"update:height"
	],
	setup(props, { slots, emit, attrs }) {
		const currentWidth = ref(props.width);
		const currentHeight = ref(props.height);
		const startPos = ref({
			x: 0,
			y: 0
		});
		const startSize = ref({
			width: 0,
			height: 0
		});
		const handleMouseDown = (handle, e, controller) => {
			e.preventDefault();
			e.stopPropagation();
			startPos.value = {
				x: e.clientX,
				y: e.clientY
			};
			startSize.value = {
				width: currentWidth.value,
				height: currentHeight.value
			};
			emit("resizeStart");
			const handleMouseMove = (moveEvent) => {
				const deltaX = moveEvent.clientX - startPos.value.x;
				const deltaY = moveEvent.clientY - startPos.value.y;
				let newWidth = startSize.value.width;
				let newHeight = startSize.value.height;
				if (handle.includes("e")) newWidth += deltaX;
				if (handle.includes("w")) newWidth -= deltaX;
				if (handle.includes("s")) newHeight += deltaY;
				if (handle.includes("n")) newHeight -= deltaY;
				newWidth = controller.constrainWidth(newWidth);
				newHeight = controller.constrainHeight(newHeight);
				currentWidth.value = newWidth;
				currentHeight.value = newHeight;
				emit("resize", {
					width: newWidth,
					height: newHeight
				});
				emit("update:width", newWidth);
				emit("update:height", newHeight);
			};
			const handleMouseUp = () => {
				emit("resizeEnd");
				(void 0).removeEventListener("mousemove", handleMouseMove);
				(void 0).removeEventListener("mouseup", handleMouseUp);
			};
			(void 0).addEventListener("mousemove", handleMouseMove);
			(void 0).addEventListener("mouseup", handleMouseUp);
		};
		return () => {
			const controller = new ResizableController({
				width: props.width,
				height: props.height,
				minWidth: props.minWidth,
				maxWidth: props.maxWidth,
				minHeight: props.minHeight,
				maxHeight: props.maxHeight,
				handles: props.handles
			});
			return h("div", {
				class: [controller.getResizableClasses(), attrs.class],
				style: {
					width: `${currentWidth.value}px`,
					height: `${currentHeight.value}px`,
					position: "relative"
				},
				...controller.getAriaAttributes()
			}, [slots.default?.(), ...controller.getHandles().map((handle) => h("div", {
				key: handle,
				class: controller.getHandleClasses(handle),
				onMousedown: (e) => {
					handleMouseDown(handle, e, controller);
				},
				style: { cursor: `${handle}-resize` }
			}))]);
		};
	}
});
var Slider = defineComponent({
	name: "Slider",
	props: {
		value: {
			type: [Number, Array],
			default: void 0
		},
		modelValue: {
			type: [Number, Array],
			default: void 0
		},
		defaultValue: {
			type: [Number, Array],
			default: 50
		},
		min: {
			type: Number,
			default: 0
		},
		max: {
			type: Number,
			default: 100
		},
		step: {
			type: Number,
			default: 1
		},
		range: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		size: {
			type: String,
			default: "md"
		}
	},
	emits: [
		"update:modelValue",
		"update:value",
		"change"
	],
	setup(props, { emit, attrs }) {
		const internalValue = ref(props.defaultValue);
		const isDragging = ref(false);
		const activeThumb = ref(0);
		const trackRef = ref(null);
		const getActiveValue = () => {
			if (props.modelValue !== void 0) return props.modelValue;
			if (props.value !== void 0) return props.value;
			return internalValue.value;
		};
		return () => {
			const currentValue = getActiveValue();
			const controller = new SliderController({
				value: currentValue,
				defaultValue: props.defaultValue,
				min: props.min,
				max: props.max,
				step: props.step,
				range: props.range,
				disabled: props.disabled,
				size: props.size
			});
			const handleTrackClick = (e) => {
				if (controller.isDisabled()) return;
				const track = trackRef.value;
				if (!track) return;
				const rect = track.getBoundingClientRect();
				const percentage = (e.clientX - rect.left) / rect.width * 100;
				const newValue = controller.getValueFromPercentage(percentage);
				if (controller.isRange()) {
					const currentValues = Array.isArray(currentValue) ? currentValue : [props.defaultValue || 0, props.defaultValue || 0];
					const newValues = [...currentValues];
					const thumbIndex = Math.abs(newValue - currentValues[0]) < Math.abs(newValue - currentValues[1]) ? 0 : 1;
					newValues[thumbIndex] = newValue;
					newValues.sort((a, b) => a - b);
					if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newValues;
					emit("update:modelValue", newValues);
					emit("update:value", newValues);
					emit("change", newValues);
				} else {
					if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newValue;
					emit("update:modelValue", newValue);
					emit("update:value", newValue);
					emit("change", newValue);
				}
			};
			const handleThumbMouseDown = (thumbIndex, e) => {
				if (controller.isDisabled()) return;
				e.preventDefault();
				e.stopPropagation();
				isDragging.value = true;
				activeThumb.value = thumbIndex;
				const handleMouseMove = (moveEvent) => {
					const track = trackRef.value;
					if (!track) return;
					const rect = track.getBoundingClientRect();
					const percentage = (moveEvent.clientX - rect.left) / rect.width * 100;
					const newValue = controller.getValueFromPercentage(percentage);
					if (controller.isRange()) {
						const newValues = [...Array.isArray(currentValue) ? currentValue : [props.defaultValue || 0, props.defaultValue || 0]];
						newValues[thumbIndex] = newValue;
						newValues.sort((a, b) => a - b);
						if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newValues;
						emit("update:modelValue", newValues);
						emit("update:value", newValues);
						emit("change", newValues);
					} else {
						if (props.modelValue === void 0 && props.value === void 0) internalValue.value = newValue;
						emit("update:modelValue", newValue);
						emit("update:value", newValue);
						emit("change", newValue);
					}
				};
				const handleMouseUp = () => {
					isDragging.value = false;
					activeThumb.value = 0;
					(void 0).removeEventListener("mousemove", handleMouseMove);
					(void 0).removeEventListener("mouseup", handleMouseUp);
				};
				(void 0).addEventListener("mousemove", handleMouseMove);
				(void 0).addEventListener("mouseup", handleMouseUp);
			};
			const renderThumbs = () => {
				if (controller.isRange()) return (Array.isArray(currentValue) ? currentValue : [props.defaultValue || 0, props.defaultValue || 0]).map((val, index) => {
					const percentage2 = controller.getPercentage(val);
					return h("div", {
						key: index,
						class: controller.getThumbClasses(isDragging.value && activeThumb.value === index),
						style: { left: `${percentage2}%` },
						onMousedown: (e) => {
							handleThumbMouseDown(index, e);
						},
						tabindex: controller.isDisabled() ? -1 : 0,
						role: "slider",
						"aria-valuenow": val,
						"aria-valuemin": controller.getMin(),
						"aria-valuemax": controller.getMax(),
						"aria-disabled": controller.isDisabled(),
						"aria-valuetext": String(val)
					});
				});
				const percentage = controller.getPercentage(currentValue);
				return h("div", {
					class: controller.getThumbClasses(isDragging.value),
					style: { left: `${percentage}%` },
					onMousedown: (e) => {
						handleThumbMouseDown(0, e);
					},
					tabindex: controller.isDisabled() ? -1 : 0,
					role: "slider",
					"aria-valuenow": currentValue,
					"aria-valuemin": controller.getMin(),
					"aria-valuemax": controller.getMax(),
					"aria-disabled": controller.isDisabled(),
					"aria-valuetext": String(currentValue)
				});
			};
			const renderFill = () => {
				if (controller.isRange()) {
					const values = Array.isArray(currentValue) ? currentValue : [props.defaultValue || 0, props.defaultValue || 0];
					const startPercentage = controller.getPercentage(values[0]);
					const endPercentage = controller.getPercentage(values[1]);
					return h("div", {
						class: controller.getFillClasses(),
						style: {
							left: `${startPercentage}%`,
							width: `${endPercentage - startPercentage}%`
						}
					});
				}
				const percentage = controller.getPercentage(currentValue);
				return h("div", {
					class: controller.getFillClasses(),
					style: { width: `${percentage}%` }
				});
			};
			return h("div", { class: [controller.getSliderClasses(), attrs.class] }, [h("div", {
				ref: trackRef,
				class: controller.getTrackClasses(),
				onClick: handleTrackClick
			}, [renderFill(), renderThumbs()])]);
		};
	}
});
function useDisclosure(props = {}) {
	const { defaultOpen = false, onOpenChange, onOpen, onClose } = props;
	const uncontrolledOpen = ref(defaultOpen);
	const isControlled = () => props.open !== void 0;
	const openComputed = computed(() => {
		if (props.open !== void 0) {
			if (typeof props.open === "function") return props.open();
			if (typeof props.open === "object" && "value" in props.open) return props.open.value;
			return props.open;
		}
		return uncontrolledOpen.value;
	});
	const handleOpenChange = (newOpen) => {
		if (!isControlled()) uncontrolledOpen.value = newOpen;
		onOpenChange?.(newOpen);
		if (newOpen) onOpen?.();
		else onClose?.();
	};
	const openDialog = () => {
		handleOpenChange(true);
	};
	const closeDialog = () => {
		handleOpenChange(false);
	};
	const toggle = () => {
		handleOpenChange(!openComputed.value);
	};
	return {
		open: openComputed,
		isOpen: openComputed,
		onOpenChange: handleOpenChange,
		openDialog,
		closeDialog,
		toggle
	};
}
var ThemeSymbol = /* @__PURE__ */ Symbol("EvaraTheme");
var ThemeProvider = defineComponent({
	name: "ThemeProvider",
	props: {
		defaultTheme: {
			type: String,
			default: "light"
		},
		theme: {
			type: Object,
			default: () => ({})
		}
	},
	setup(props, { slots }) {
		const currentTheme = ref(props.defaultTheme);
		const customTokens = ref(props.theme);
		const setTheme = (themeName) => {
			currentTheme.value = themeName;
		};
		const toggleTheme = () => {
			currentTheme.value = currentTheme.value === "light" ? "dark" : "light";
		};
		const setCustomTokens = (tokens) => {
			customTokens.value = tokens;
		};
		watch([currentTheme, customTokens], () => {});
		provide(ThemeSymbol, {
			theme: currentTheme,
			tokens: customTokens,
			setTheme,
			toggleTheme,
			setCustomTokens
		});
		return () => slots.default ? slots.default() : null;
	}
});
/**
* @file Button.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Button interactive action component.
*
* @description
* Renders interactive buttons with polymorphic tags, loading spinners, size variants, color themes, and ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Input.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Input text field component.
*
* @description
* Renders single-line text input fields supporting v-model bindings, prefix/suffix slots, size variants, and ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Checkbox.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Checkbox toggle input component.
*
* @description
* Renders checkbox input toggles supporting v-model boolean state, indeterminate dash icons, label text wrappers, and ARIA checkbox roles.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file RadioGroupContext.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue InjectionKey context definition for RadioGroup radio button synchronization.
*
* @description
* Defines RadioGroupContextValue interface and exports RadioGroupKey symbol for Vue injection context.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Radio.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Radio option input component.
*
* @description
* Renders individual radio button options with RadioGroup injection context integration, label wrappers, and radio ARIA roles.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file FieldGroup.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue FieldGroup form field grouping UI component.
*
* @description
* Groups multiple form field controls with inherited disabled and required states via Vue injection context.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Field.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Field form wrapper UI component.
*
* @description
* Wraps individual form input controls with label headers, required asterisks, helper text hints, and validation error messages.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Form.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Form container component with Field, Item, Label, Control, Description, and Message sub-components.
*
* @description
* Manages form state validation, reactive submit handlers, error subscriptions, and accessible form control markup.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file InputGroup.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue InputGroup input addon container component.
*
* @description
* Combines input fields with prepend and append addon buttons or text indicators in a unified input control layout.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file InputOTP.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue InputOTP pin code input component.
*
* @description
* Renders segmented numeric pin inputs supporting clipboard paste parsing, auto-focus progression, backspace handling, and ARIA digit labels.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Card.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Card container component with Header, Body, and Footer sub-components.
*
* @description
* Renders flexible container boxes with variant styles, box shadow elevations, and compound sub-components.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Separator.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Separator divider line component.
*
* @description
* Renders layout divider lines with horizontal/vertical orientations, color themes, and ARIA separator roles.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Avatar.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Avatar user profile picture UI component.
*
* @description
* Renders user profile avatars supporting image sources, text initials fallbacks, presence status badges, and size variants.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Badge.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Badge status tag UI component.
*
* @description
* Renders small inline status badges with support for color themes, size variants, and corner position styling.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Alert.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Alert notification callout component.
*
* @description
* Renders banner callouts supporting contextual variants, dismiss buttons, icons, and ARIA alert roles.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ProgressBar.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue ProgressBar progress indicator UI component.
*
* @description
* Renders progress bar indicators with percentage width fills, indeterminate animation modes, color themes, and ARIA progressbar attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Skeleton.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Skeleton loading placeholder UI component.
*
* @description
* Renders animated loading skeleton blocks with shape variants (text, circle, rectangle, square) and ARIA status attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Spinner.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Spinner loading activity indicator component.
*
* @description
* Renders spinning activity loading indicators with size tokens, color themes, and ARIA status attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Breadcrumb.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Breadcrumb navigation hierarchy UI component.
*
* @description
* Renders ordered list links with configurable separators and active page ARIA indicators for site path navigation.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Pagination.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Pagination page navigation control component.
*
* @description
* Renders pagination page buttons with previous/next controls, page number ranges, ellipsis truncated page ranges, and navigation ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Dialog.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Dialog modal component with Trigger, Overlay, Content, Header, Body, Footer, and Close sub-components.
*
* @description
* Renders modal dialog overlays with focus trapping, keyboard escape listeners, backdrop click dismissal, and compound sub-components.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Popover.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Popover floating content card component with Root, Trigger, Content, and Close sub-components.
*
* @description
* Renders positioned floating card panels with trigger buttons, click-outside dismissal, and popover ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file AlertDialog.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue AlertDialog modal confirmation prompt component.
*
* @description
* Renders modal confirmation popups with backdrop overlay clicks, focus restore, keyboard escape listeners, and alertdialog ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ButtonGroup.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue ButtonGroup toolbar container UI component.
*
* @description
* Groups adjacent buttons with unified borders, orientation layout variants (horizontal/vertical), and group ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Select.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Select dropdown menu picker component.
*
* @description
* Renders select dropdowns supporting single and multi-selection modes, search input filters, keyboard listbox navigation, and click-outside popover dismissals.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file DatePicker.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue DatePicker input component with dropdown calendar popover.
*
* @description
* Renders date inputs with popup calendars supporting single and range date selections, min/max bounds, and click-outside popover dismissals.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Calendar.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Calendar date picker grid UI component.
*
* @description
* Renders month date grids with v-model date selection, month navigation controls, min/max bounds, and disabled date filters.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ContextMenu.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue ContextMenu right-click popup menu component.
*
* @description
* Renders floating right-click context menus at cursor coordinates (x,y) with click-outside dismissal and menuitem ARIA attributes.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Carousel.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Carousel interactive slideshow slider component.
*
* @description
* Renders slide carousels supporting touch gestures, infinite loops, autoplay timers, arrow navigation, and dot indicators.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Resizable.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Resizable drag handle panel layout component.
*
* @description
* Renders resizable containers with interactive drag handles (n, s, e, w, ne, nw, se, sw) and min/max width/height constraints.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file Slider.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue Slider range input UI component.
*
* @description
* Renders interactive range sliders supporting single-thumb and dual-thumb values, drag thumb listeners, step precision math, and slider ARIA roles.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file index.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Central export index for all Vue components and TypeScript types.
*
* @description
* Re-exports Vue UI components and associated prop interface definitions for integration in Vue 3 applications.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file plugin.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Evara UI Vue plugin factory and unplugin-vue-components resolver.
*
* @description
* Implements createEvara plugin installer registering standard and prefixed Vue components globally,
* compound sub-components, and exports the EvaraResolver function for build-time auto-importing.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file useDisclosure.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue 3 disclosure open/close toggle composable.
*
* @description
* Manages open/close toggle state for dialogs, modals, popovers, and context menus in Vue 3,
* providing reactive ref states and helper action functions.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file useControllableState.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue 3 controlled and uncontrolled reactive state composable.
*
* @description
* Manages controlled and uncontrolled reactive component states in Vue 3, accepting prop refs, getter functions,
* or direct values while maintaining fallback uncontrolled ref state.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file useController.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue 3 composable adapter for Evara core headless component controllers.
*
* @description
* Provides reactive computed controller instantiation helpers for core controllers in Vue 3,
* exposing specific composable factories for DialogController, SliderController, and PaginationController.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file ThemeProvider.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Vue ThemeProvider component and useTheme composable.
*
* @description
* Provides Vue context theme state management, CSS custom property application, light/dark mode toggling,
* and exposes useTheme composable for injecting theme context in Vue 3 applications.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
/**
* @file index.ts
*
* @version 1.0.0
* @author BleckWolf25
* @license MIT
*
* @summary Main entry point for the @bleckwolf25/vue package.
*
* @description
* Re-exports all Vue components, composables, ThemeProvider component, and the global Vue plugin object EvaraUI.
*
* @since 10/06/2026
* @updated 27/07/2026
*/
// app.vue?vue&type=script&setup=true&lang.ts
var app_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		const otpValue = ref("");
		const isModalOpen = ref(false);
		const disclosure = useDisclosure({ defaultOpen: false });
		const { form } = useForm({
			initialValues: { email: "" },
			validate: (values) => !values.email ? { email: "Email required for Nuxt SSR" } : {},
			onSubmit: (values) => {
				alert(`Nuxt Form Submitted: ${JSON.stringify(values)}`);
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_CardHeader = resolveComponent("CardHeader");
			const _component_CardBody = resolveComponent("CardBody");
			_push(ssrRenderComponent(ThemeProvider, mergeProps({ "default-theme": "light" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div style="padding:3rem;max-width:800px;margin:0 auto;font-family:system-ui, sans-serif;"${_scopeId}><header style="margin-bottom:2rem;"${_scopeId}><h1 style="display:flex;align-items:center;gap:0.75rem;"${_scopeId}> Nuxt 4 + Evara UI `);
						_push(ssrRenderComponent(Badge, { color: "primary" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` SSR Powered `);
								else return [createTextVNode(" SSR Powered ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</h1><p style="color:#6b7280;"${_scopeId}> Zero-config component auto-imports &amp; SSR hydration with @bleckwolf25/nuxt. </p></header>`);
						_push(ssrRenderComponent(Alert, {
							variant: "success",
							"show-icon": "",
							style: { "margin-bottom": "1.5rem" }
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Nuxt module auto-registered all Evara components, composables (useForm, useTheme, useDisclosure), and ThemeProvider! `);
								else return [createTextVNode(" Nuxt module auto-registered all Evara components, composables (useForm, useTheme, useDisclosure), and ThemeProvider! ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(350px, 1fr));gap:1.5rem;"${_scopeId}>`);
						_push(ssrRenderComponent(Card, { variant: "outline" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_component_CardHeader, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<h3 style="margin:0;"${_scopeId}> SSR Auto-Imported Form </h3>`);
											else return [createVNode("h3", { style: { "margin": "0" } }, " SSR Auto-Imported Form ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(_component_CardBody, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(Form, { form: unref(form) }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(FormField, { name: "email" }, {
															default: withCtx(({ value, onChange, onBlur }, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(FormItem, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(ssrRenderComponent(FormLabel, null, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(`Email Address`);
																					else return [createTextVNode("Email Address")];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																			_push(ssrRenderComponent(FormControl, null, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(ssrRenderComponent(Input, {
																						type: "email",
																						value,
																						placeholder: "nuxt@evara.dev",
																						onInput: (e) => onChange(e.target.value),
																						onBlur
																					}, null, _parent, _scopeId));
																					else return [createVNode(Input, {
																						type: "email",
																						value,
																						placeholder: "nuxt@evara.dev",
																						onInput: (e) => onChange(e.target.value),
																						onBlur
																					}, null, 8, [
																						"value",
																						"onInput",
																						"onBlur"
																					])];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																			_push(ssrRenderComponent(FormMessage, null, null, _parent, _scopeId));
																		} else return [
																			createVNode(FormLabel, null, {
																				default: withCtx(() => [createTextVNode("Email Address")]),
																				_: 1
																			}),
																			createVNode(FormControl, null, {
																				default: withCtx(() => [createVNode(Input, {
																					type: "email",
																					value,
																					placeholder: "nuxt@evara.dev",
																					onInput: (e) => onChange(e.target.value),
																					onBlur
																				}, null, 8, [
																					"value",
																					"onInput",
																					"onBlur"
																				])]),
																				_: 2
																			}, 1024),
																			createVNode(FormMessage)
																		];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(FormItem, null, {
																	default: withCtx(() => [
																		createVNode(FormLabel, null, {
																			default: withCtx(() => [createTextVNode("Email Address")]),
																			_: 1
																		}),
																		createVNode(FormControl, null, {
																			default: withCtx(() => [createVNode(Input, {
																				type: "email",
																				value,
																				placeholder: "nuxt@evara.dev",
																				onInput: (e) => onChange(e.target.value),
																				onBlur
																			}, null, 8, [
																				"value",
																				"onInput",
																				"onBlur"
																			])]),
																			_: 2
																		}, 1024),
																		createVNode(FormMessage)
																	]),
																	_: 2
																}, 1024)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(Button, {
															type: "submit",
															variant: "primary",
															style: { "margin-top": "1rem" }
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(` Submit Nuxt Form `);
																else return [createTextVNode(" Submit Nuxt Form ")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(FormField, { name: "email" }, {
														default: withCtx(({ value, onChange, onBlur }) => [createVNode(FormItem, null, {
															default: withCtx(() => [
																createVNode(FormLabel, null, {
																	default: withCtx(() => [createTextVNode("Email Address")]),
																	_: 1
																}),
																createVNode(FormControl, null, {
																	default: withCtx(() => [createVNode(Input, {
																		type: "email",
																		value,
																		placeholder: "nuxt@evara.dev",
																		onInput: (e) => onChange(e.target.value),
																		onBlur
																	}, null, 8, [
																		"value",
																		"onInput",
																		"onBlur"
																	])]),
																	_: 2
																}, 1024),
																createVNode(FormMessage)
															]),
															_: 2
														}, 1024)]),
														_: 1
													}), createVNode(Button, {
														type: "submit",
														variant: "primary",
														style: { "margin-top": "1rem" }
													}, {
														default: withCtx(() => [createTextVNode(" Submit Nuxt Form ")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(Form, { form: unref(form) }, {
												default: withCtx(() => [createVNode(FormField, { name: "email" }, {
													default: withCtx(({ value, onChange, onBlur }) => [createVNode(FormItem, null, {
														default: withCtx(() => [
															createVNode(FormLabel, null, {
																default: withCtx(() => [createTextVNode("Email Address")]),
																_: 1
															}),
															createVNode(FormControl, null, {
																default: withCtx(() => [createVNode(Input, {
																	type: "email",
																	value,
																	placeholder: "nuxt@evara.dev",
																	onInput: (e) => onChange(e.target.value),
																	onBlur
																}, null, 8, [
																	"value",
																	"onInput",
																	"onBlur"
																])]),
																_: 2
															}, 1024),
															createVNode(FormMessage)
														]),
														_: 2
													}, 1024)]),
													_: 1
												}), createVNode(Button, {
													type: "submit",
													variant: "primary",
													style: { "margin-top": "1rem" }
												}, {
													default: withCtx(() => [createTextVNode(" Submit Nuxt Form ")]),
													_: 1
												})]),
												_: 1
											}, 8, ["form"])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(_component_CardHeader, null, {
									default: withCtx(() => [createVNode("h3", { style: { "margin": "0" } }, " SSR Auto-Imported Form ")]),
									_: 1
								}), createVNode(_component_CardBody, null, {
									default: withCtx(() => [createVNode(Form, { form: unref(form) }, {
										default: withCtx(() => [createVNode(FormField, { name: "email" }, {
											default: withCtx(({ value, onChange, onBlur }) => [createVNode(FormItem, null, {
												default: withCtx(() => [
													createVNode(FormLabel, null, {
														default: withCtx(() => [createTextVNode("Email Address")]),
														_: 1
													}),
													createVNode(FormControl, null, {
														default: withCtx(() => [createVNode(Input, {
															type: "email",
															value,
															placeholder: "nuxt@evara.dev",
															onInput: (e) => onChange(e.target.value),
															onBlur
														}, null, 8, [
															"value",
															"onInput",
															"onBlur"
														])]),
														_: 2
													}, 1024),
													createVNode(FormMessage)
												]),
												_: 2
											}, 1024)]),
											_: 1
										}), createVNode(Button, {
											type: "submit",
											variant: "primary",
											style: { "margin-top": "1rem" }
										}, {
											default: withCtx(() => [createTextVNode(" Submit Nuxt Form ")]),
											_: 1
										})]),
										_: 1
									}, 8, ["form"])]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Card, { variant: "outline" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_component_CardHeader, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<h3 style="margin:0;"${_scopeId}> 2FA Security Module </h3>`);
											else return [createVNode("h3", { style: { "margin": "0" } }, " 2FA Security Module ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(_component_CardBody, { style: {
										"display": "flex",
										"flex-direction": "column",
										"gap": "1.25rem"
									} }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<p style="margin:0;color:#4b5563;"${_scopeId}> Enter 6-digit code: </p>`);
												_push(ssrRenderComponent(InputOTP, {
													modelValue: unref(otpValue),
													"onUpdate:modelValue": ($event) => isRef(otpValue) ? otpValue.value = $event : null,
													length: 6
												}, null, _parent, _scopeId));
												_push(`<div style="display:flex;gap:0.75rem;"${_scopeId}>`);
												_push(ssrRenderComponent(Button, {
													variant: "primary",
													onClick: ($event) => isModalOpen.value = true
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` Verify OTP `);
														else return [createTextVNode(" Verify OTP ")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(Button, {
													variant: "secondary",
													onClick: ($event) => unref(disclosure).toggle()
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` Info `);
														else return [createTextVNode(" Info ")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(`</div>`);
											} else return [
												createVNode("p", { style: {
													"margin": "0",
													"color": "#4b5563"
												} }, " Enter 6-digit code: "),
												createVNode(InputOTP, {
													modelValue: unref(otpValue),
													"onUpdate:modelValue": ($event) => isRef(otpValue) ? otpValue.value = $event : null,
													length: 6
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode("div", { style: {
													"display": "flex",
													"gap": "0.75rem"
												} }, [createVNode(Button, {
													variant: "primary",
													onClick: ($event) => isModalOpen.value = true
												}, {
													default: withCtx(() => [createTextVNode(" Verify OTP ")]),
													_: 1
												}, 8, ["onClick"]), createVNode(Button, {
													variant: "secondary",
													onClick: ($event) => unref(disclosure).toggle()
												}, {
													default: withCtx(() => [createTextVNode(" Info ")]),
													_: 1
												}, 8, ["onClick"])])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(_component_CardHeader, null, {
									default: withCtx(() => [createVNode("h3", { style: { "margin": "0" } }, " 2FA Security Module ")]),
									_: 1
								}), createVNode(_component_CardBody, { style: {
									"display": "flex",
									"flex-direction": "column",
									"gap": "1.25rem"
								} }, {
									default: withCtx(() => [
										createVNode("p", { style: {
											"margin": "0",
											"color": "#4b5563"
										} }, " Enter 6-digit code: "),
										createVNode(InputOTP, {
											modelValue: unref(otpValue),
											"onUpdate:modelValue": ($event) => isRef(otpValue) ? otpValue.value = $event : null,
											length: 6
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode("div", { style: {
											"display": "flex",
											"gap": "0.75rem"
										} }, [createVNode(Button, {
											variant: "primary",
											onClick: ($event) => isModalOpen.value = true
										}, {
											default: withCtx(() => [createTextVNode(" Verify OTP ")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button, {
											variant: "secondary",
											onClick: ($event) => unref(disclosure).toggle()
										}, {
											default: withCtx(() => [createTextVNode(" Info ")]),
											_: 1
										}, 8, ["onClick"])])
									]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						_push(ssrRenderComponent(Dialog, {
							open: unref(isModalOpen),
							"onUpdate:open": ($event) => isRef(isModalOpen) ? isModalOpen.value = $event : null
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(DialogHeader, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<h3 style="margin:0;"${_scopeId}> Verification Status </h3>`);
											else return [createVNode("h3", { style: { "margin": "0" } }, " Verification Status ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(DialogBody, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<p${_scopeId}>Code entered: <strong${_scopeId}>${ssrInterpolate(unref(otpValue) || "None")}</strong></p>`);
											else return [createVNode("p", null, [createTextVNode("Code entered: "), createVNode("strong", null, toDisplayString(unref(otpValue) || "None"), 1)])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(DialogFooter, { style: {
										"display": "flex",
										"justify-content": "flex-end"
									} }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(Button, {
												variant: "primary",
												onClick: ($event) => isModalOpen.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` Close `);
													else return [createTextVNode(" Close ")];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(Button, {
												variant: "primary",
												onClick: ($event) => isModalOpen.value = false
											}, {
												default: withCtx(() => [createTextVNode(" Close ")]),
												_: 1
											}, 8, ["onClick"])];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(DialogHeader, null, {
										default: withCtx(() => [createVNode("h3", { style: { "margin": "0" } }, " Verification Status ")]),
										_: 1
									}),
									createVNode(DialogBody, null, {
										default: withCtx(() => [createVNode("p", null, [createTextVNode("Code entered: "), createVNode("strong", null, toDisplayString(unref(otpValue) || "None"), 1)])]),
										_: 1
									}),
									createVNode(DialogFooter, { style: {
										"display": "flex",
										"justify-content": "flex-end"
									} }, {
										default: withCtx(() => [createVNode(Button, {
											variant: "primary",
											onClick: ($event) => isModalOpen.value = false
										}, {
											default: withCtx(() => [createTextVNode(" Close ")]),
											_: 1
										}, 8, ["onClick"])]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { style: {
						"padding": "3rem",
						"max-width": "800px",
						"margin": "0 auto",
						"font-family": "system-ui, sans-serif"
					} }, [
						createVNode("header", { style: { "margin-bottom": "2rem" } }, [createVNode("h1", { style: {
							"display": "flex",
							"align-items": "center",
							"gap": "0.75rem"
						} }, [createTextVNode(" Nuxt 4 + Evara UI "), createVNode(Badge, { color: "primary" }, {
							default: withCtx(() => [createTextVNode(" SSR Powered ")]),
							_: 1
						})]), createVNode("p", { style: { "color": "#6b7280" } }, " Zero-config component auto-imports & SSR hydration with @bleckwolf25/nuxt. ")]),
						createVNode(Alert, {
							variant: "success",
							"show-icon": "",
							style: { "margin-bottom": "1.5rem" }
						}, {
							default: withCtx(() => [createTextVNode(" Nuxt module auto-registered all Evara components, composables (useForm, useTheme, useDisclosure), and ThemeProvider! ")]),
							_: 1
						}),
						createVNode("div", { style: {
							"display": "grid",
							"grid-template-columns": "repeat(auto-fit, minmax(350px, 1fr))",
							"gap": "1.5rem"
						} }, [createVNode(Card, { variant: "outline" }, {
							default: withCtx(() => [createVNode(_component_CardHeader, null, {
								default: withCtx(() => [createVNode("h3", { style: { "margin": "0" } }, " SSR Auto-Imported Form ")]),
								_: 1
							}), createVNode(_component_CardBody, null, {
								default: withCtx(() => [createVNode(Form, { form: unref(form) }, {
									default: withCtx(() => [createVNode(FormField, { name: "email" }, {
										default: withCtx(({ value, onChange, onBlur }) => [createVNode(FormItem, null, {
											default: withCtx(() => [
												createVNode(FormLabel, null, {
													default: withCtx(() => [createTextVNode("Email Address")]),
													_: 1
												}),
												createVNode(FormControl, null, {
													default: withCtx(() => [createVNode(Input, {
														type: "email",
														value,
														placeholder: "nuxt@evara.dev",
														onInput: (e) => onChange(e.target.value),
														onBlur
													}, null, 8, [
														"value",
														"onInput",
														"onBlur"
													])]),
													_: 2
												}, 1024),
												createVNode(FormMessage)
											]),
											_: 2
										}, 1024)]),
										_: 1
									}), createVNode(Button, {
										type: "submit",
										variant: "primary",
										style: { "margin-top": "1rem" }
									}, {
										default: withCtx(() => [createTextVNode(" Submit Nuxt Form ")]),
										_: 1
									})]),
									_: 1
								}, 8, ["form"])]),
								_: 1
							})]),
							_: 1
						}), createVNode(Card, { variant: "outline" }, {
							default: withCtx(() => [createVNode(_component_CardHeader, null, {
								default: withCtx(() => [createVNode("h3", { style: { "margin": "0" } }, " 2FA Security Module ")]),
								_: 1
							}), createVNode(_component_CardBody, { style: {
								"display": "flex",
								"flex-direction": "column",
								"gap": "1.25rem"
							} }, {
								default: withCtx(() => [
									createVNode("p", { style: {
										"margin": "0",
										"color": "#4b5563"
									} }, " Enter 6-digit code: "),
									createVNode(InputOTP, {
										modelValue: unref(otpValue),
										"onUpdate:modelValue": ($event) => isRef(otpValue) ? otpValue.value = $event : null,
										length: 6
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("div", { style: {
										"display": "flex",
										"gap": "0.75rem"
									} }, [createVNode(Button, {
										variant: "primary",
										onClick: ($event) => isModalOpen.value = true
									}, {
										default: withCtx(() => [createTextVNode(" Verify OTP ")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button, {
										variant: "secondary",
										onClick: ($event) => unref(disclosure).toggle()
									}, {
										default: withCtx(() => [createTextVNode(" Info ")]),
										_: 1
									}, 8, ["onClick"])])
								]),
								_: 1
							})]),
							_: 1
						})]),
						createVNode(Dialog, {
							open: unref(isModalOpen),
							"onUpdate:open": ($event) => isRef(isModalOpen) ? isModalOpen.value = $event : null
						}, {
							default: withCtx(() => [
								createVNode(DialogHeader, null, {
									default: withCtx(() => [createVNode("h3", { style: { "margin": "0" } }, " Verification Status ")]),
									_: 1
								}),
								createVNode(DialogBody, null, {
									default: withCtx(() => [createVNode("p", null, [createTextVNode("Code entered: "), createVNode("strong", null, toDisplayString(unref(otpValue) || "None"), 1)])]),
									_: 1
								}),
								createVNode(DialogFooter, { style: {
									"display": "flex",
									"justify-content": "flex-end"
								} }, {
									default: withCtx(() => [createVNode(Button, {
										variant: "primary",
										onClick: ($event) => isModalOpen.value = false
									}, {
										default: withCtx(() => [createTextVNode(" Close ")]),
										_: 1
									}, 8, ["onClick"])]),
									_: 1
								})
							]),
							_: 1
						}, 8, ["open", "onUpdate:open"])
					])];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app.vue
var _sfc_setup$2 = app_vue_vue_type_script_setup_true_lang_default.setup;
app_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var app_default = app_vue_vue_type_script_setup_true_lang_default;
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/components/nuxt-error-page.vue
var _sfc_main$1 = {
	__name: "nuxt-error-page",
	__ssrInlineRender: true,
	props: { error: Object },
	async setup(__props) {
		let __temp, __restore;
		const _error = __props.error;
		const status = Number(_error.statusCode || 500);
		const is404 = status === 404;
		const statusText = _error.statusMessage ?? (is404 ? "Page Not Found" : "Internal Server Error");
		const description = _error.message || statusText;
		const stack = void 0;
		const ErrorTemplate = (is404 ? ([__temp, __restore] = withAsyncContext(() => import('../build/error-404-IzR7nwI2.mjs')), __temp = await __temp, __restore(), __temp) : ([__temp, __restore] = withAsyncContext(() => import('../build/error-500-9U6S9QFP.mjs')), __temp = await __temp, __restore(), __temp)).default;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ErrorTemplate), mergeProps({
				status: unref(status),
				statusText: unref(statusText),
				statusCode: unref(status),
				statusMessage: unref(statusText),
				description: unref(description),
				stack: unref(stack)
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/components/nuxt-error-page.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// virtual:nuxt:%23build%2Fisland-renderer.mjs
var IslandRenderer = () => null;
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/components/nuxt-root.vue
var _sfc_main = {
	__name: "nuxt-root",
	__ssrInlineRender: true,
	setup(__props) {
		const nuxtApp = useNuxtApp();
		nuxtApp.deferHydration();
		nuxtApp.ssrContext.url;
		const SingleRenderer = false;
		provide(PageRouteSymbol, useRoute());
		nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
		const error = /* @__PURE__ */ useError();
		const abortRender = error.value && !nuxtApp.ssrContext.error;
		onErrorCaptured((err, target, info) => {
			nuxtApp.hooks.callHook("vue:error", err, target, info)?.catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
			{
				const p = nuxtApp.runWithContext(() => showError(createErrorFromThrown(err, {
					route: nuxtApp._route
				})));
				onServerPrefetch(() => p);
				_invokeAppErrorHandler(nuxtApp, err, target, info);
				return false;
			}
		});
		const islandContext = nuxtApp.ssrContext.islandContext;
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					if (unref(abortRender)) _push(`<div></div>`);
					else if (unref(error)) _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
					else if (unref(islandContext)) _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
					else if (unref(SingleRenderer)) renderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
					else _push(ssrRenderComponent(unref(app_default), null, null, _parent));
				}});
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/components/nuxt-root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
// ../../node_modules/.bun/nuxt@4.7.1+c9ac3c2de0958dfb/node_modules/nuxt/dist/app/entry.js
var entry$1 = async function createNuxtAppServer(ssrContext) {
	const vueApp = createApp(_sfc_main);
	const nuxt = createNuxtApp({
		vueApp,
		ssrContext
	});
	try {
		await applyPlugins(nuxt, virtual_nuxt__23build_2Fplugins_server_default);
		await nuxt.hooks.callHook("app:created", vueApp);
	} catch (error) {
		await nuxt.hooks.callHook("app:error", error);
		nuxt.payload.error ||= createErrorFromThrown(error, { route: nuxt._route });
	}
	if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) throw new Error("skipping render");
	return vueApp;
};
var entry_default = ((ssrContext) => entry$1(ssrContext));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: entry_default
}, Symbol.toStringTag, { value: 'Module' }));

export { useNuxtApp as a, br as b, useRuntimeConfig as c, isRootedPath as d, encodeRoutePath as e, withoutTrailingSlash as f, nuxtLinkDefaults as g, hasProtocol as h, isAbsoluteHref as i, joinURL as j, defineProdDiagnostics as k, prodReporters as l, docsBase as m, navigateTo as n, entry as o, parseQuery as p, qn as q, resolveRouteObject as r, sanitizeAnchorHref as s, useRouter as u, withTrailingSlash as w };
//# sourceMappingURL=entry.mjs.map
