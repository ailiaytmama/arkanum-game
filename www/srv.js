var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { websocketMask, websocketUnmask } = require("http");
    var {
      types: { isAnyArrayBuffer }
    } = require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module2.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module2.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end2 = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end2 === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end2 === -1 && start !== -1) end2 = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end2 === -1) end2 = i;
            const name = header.slice(start, end2);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end2 = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end2 === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end2 === -1 && start !== -1) end2 = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end2 === -1) end2 = i;
            push(params, header.slice(start, end2), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end2 = -1;
          } else if (code === 61 && start !== -1 && end2 === -1) {
            paramName = header.slice(start, i);
            start = end2 = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end2 = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end2 === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end2 === -1) end2 = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end2 === -1) end2 = i;
            let value = header.slice(start, end2);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end2 = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end2 === -1) end2 = i;
      const token2 = header.slice(start, end2);
      if (extensionName === void 0) {
        push(offers, token2, params);
      } else {
        if (paramName === void 0) {
          push(params, token2, true);
        } else if (mustUnescape) {
          push(params, paramName, token2.replace(/\\/g, ""));
        } else {
          push(params, paramName, token2);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var https = require("https");
    var http2 = require("http");
    var net = require("net");
    var querystring = require("querystring");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end2 = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end2 === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end2 === -1 && start !== -1) end2 = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end2 === -1) end2 = i;
          const protocol2 = header.slice(start, end2);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end2 = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end2 !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var http2 = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// server/main.js
var import_dgram = __toESM(require("dgram"));
var import_os = __toESM(require("os"));

// src/net/data.js
var data_exports = {};
__export(data_exports, {
  CAP: () => CAP,
  ITEMS: () => ITEMS,
  MAXP: () => MAXP,
  MOBS: () => MOBS,
  NETV: () => NETV,
  NODES: () => NODES,
  PERK: () => PERK,
  PORT: () => PORT,
  RAR: () => RAR,
  RECIPES: () => RECIPES,
  REGIONS: () => REGIONS,
  SLOTS: () => SLOTS,
  SPAWNS: () => SPAWNS,
  STATD: () => STATD,
  STATN: () => STATN,
  STATS: () => STATS,
  UDP: () => UDP,
  WB: () => WB,
  WT: () => WT,
  WTK: () => WTK,
  coins: () => coins,
  mobCoin: () => mobCoin,
  mobDMG: () => mobDMG,
  mobHP: () => mobHP,
  mobXP: () => mobXP,
  upChance: () => upChance,
  upCost: () => upCost,
  upK: () => upK,
  xpNeed: () => xpNeed
});
var NETV = 6;
var PORT = 7777;
var UDP = 7776;
var MAXP = 200;
var CAP = 40;
var STATS = ["str", "hp", "def", "agi", "int", "cha", "per", "luck"];
var STATN = { str: "\u0421\u0438\u043B\u0430", hp: "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435", def: "\u0417\u0430\u0449\u0438\u0442\u0430", agi: "\u041B\u043E\u0432\u043A\u043E\u0441\u0442\u044C", int: "\u0418\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442", cha: "\u0425\u0430\u0440\u0438\u0437\u043C\u0430", per: "\u0412\u043E\u0441\u043F\u0440\u0438\u044F\u0442\u0438\u0435", luck: "\u0423\u0434\u0430\u0447\u0430" };
var STATD = { str: "\u0443\u0440\u043E\u043D \u0432 \u0431\u043B\u0438\u0436\u043D\u0435\u043C \u0431\u043E\u044E", hp: "\u0437\u0430\u043F\u0430\u0441 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", def: "\u043C\u0435\u043D\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430", agi: "\u0443\u0440\u043E\u043D \u043B\u0443\u043A\u0430 \u0438 \u043A\u0438\u043D\u0436\u0430\u043B\u043E\u0432, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C", int: "\u043C\u0430\u0433\u0438\u044F, \u043C\u0430\u043D\u0430, \u043B\u0435\u0447\u0435\u043D\u0438\u0435", cha: "\u0446\u0435\u043D\u044B \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B", per: "\u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C, \u043C\u0435\u0442\u043A\u043E\u0441\u0442\u044C, \u043D\u0430\u0445\u043E\u0434\u043A\u0438", luck: "\u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0443\u0434\u0430\u0440\u044B \u0438 \u0434\u043E\u0431\u044B\u0447\u0430" };
var xpNeed = (l) => Math.round(l <= 10 ? 200 + (l - 1) * 91 : 1020 + (l - 10) * 260 + (l - 10) ** 2 * 26);
var RAR = [{ n: "\u041E\u0431\u044B\u0447\u043D\u043E\u0435", c: "#d9d4c6" }, { n: "\u041D\u0435\u043E\u0431\u044B\u0447\u043D\u043E\u0435", c: "#7fe08a" }, { n: "\u0420\u0435\u0434\u043A\u043E\u0435", c: "#6ab8ff" }, { n: "\u042D\u043F\u0438\u0447\u0435\u0441\u043A\u043E\u0435", c: "#c88aff" }, { n: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u0435", c: "#ffb84a" }];
var coins = (c) => {
  const g = Math.floor(c / 1e4), s2 = Math.floor(c / 100) % 100, m = c % 100;
  return ((g ? g + " \u0437\u043E\u043B. " : "") + (s2 ? s2 + " \u0441\u0435\u0440. " : "") + (m || !g && !s2 ? m + " \u043C\u0435\u0434\u043D." : "")).trim();
};
var WT = {
  fist: { n: "\u041A\u0443\u043B\u0430\u043A\u0438", st: "str", m: 1, r: 2, sp: 1.08, d: "\u0411\u044B\u0441\u0442\u0440\u043E, \u0431\u043B\u0438\u0437\u043A\u043E, \u0431\u0435\u0437 \u0436\u0435\u043B\u0435\u0437\u0430. \u041F\u0443\u0442\u044C \u0431\u043E\u0439\u0446\u0430.", chain: [["jab", 0.4, 0.15, 1.2, 1], ["cross", 0.48, 0.19, 1.2, 1.15], ["hook", 0.52, 0.22, 1.7, 1.3], ["kick", 0.72, 0.31, 1.7, 1.5], ["upper", 0.9, 0.33, 1.5, 2.1]] },
  sword: { n: "\u041C\u0435\u0447 \u0438 \u0449\u0438\u0442", st: "str", m: 1.12, r: 2.35, block: 0.35, d: "\u0429\u0438\u0442 \u0433\u0430\u0441\u0438\u0442 \u0447\u0430\u0441\u0442\u044C \u0443\u0440\u043E\u043D\u0430. \u0414\u043B\u044F \u0442\u0435\u0445, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u0432\u043F\u0435\u0440\u0435\u0434\u0438.", chain: [["slash1", 0.62, 0.23, 1.8, 1], ["slash2", 0.6, 0.21, 1.8, 1.05], ["stab", 0.62, 0.25, 1, 1.25], ["bash", 0.64, 0.24, 1.6, 1.4]] },
  great: { n: "\u0414\u0432\u0443\u0440\u0443\u0447\u043D\u044B\u0439 \u043C\u0435\u0447", st: "str", m: 1.7, r: 3, sp: 0.94, d: "\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u0438 \u0441\u0442\u0440\u0430\u0448\u043D\u043E: \u0448\u0438\u0440\u043E\u043A\u0430\u044F \u0434\u0443\u0433\u0430, \u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u0443\u0440\u043E\u043D.", chain: [["gsw1", 0.92, 0.36, 2.4, 1.2], ["gsw2", 0.88, 0.32, 2.4, 1.25], ["gsw3", 1.08, 0.47, 1.4, 1.8], ["gsw4", 1.05, 0.36, 4.2, 1.9]] },
  katana: { n: "\u041A\u0430\u0442\u0430\u043D\u0430", st: "agi", st2: "str", m: 1.28, r: 2.6, crit: 0.06, d: "\u0422\u043E\u0447\u043D\u044B\u0435 \u0431\u044B\u0441\u0442\u0440\u044B\u0435 \u0440\u0430\u0437\u0440\u0435\u0437\u044B. \u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u0447\u0430\u0449\u0435.", chain: [["kat1", 0.54, 0.18, 1.8, 0.95], ["kat2", 0.52, 0.16, 1.8, 1], ["kat3", 0.54, 0.17, 1.8, 1.2], ["kat4", 0.94, 0.46, 2.4, 1.9]] },
  daggers: { n: "\u041F\u0430\u0440\u043D\u044B\u0435 \u043A\u0438\u043D\u0436\u0430\u043B\u044B", st: "agi", m: 0.92, r: 1.9, sp: 1.12, crit: 0.1, d: "\u0421\u0430\u043C\u0430\u044F \u0431\u044B\u0441\u0442\u0440\u0430\u044F \u0441\u0435\u0440\u0438\u044F. \u0412 \u0441\u043F\u0438\u043D\u0443 \u2014 \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u043D\u0435\u0435.", chain: [["dag1", 0.34, 0.11, 1.3, 0.75], ["dag2", 0.34, 0.11, 1.3, 0.8], ["dag3", 0.42, 0.16, 1.5, 1.05], ["dag4", 0.64, 0.24, 2.4, 1.3], ["dag5", 0.7, 0.32, 1.6, 1.6]] },
  spear: { n: "\u041A\u043E\u043F\u044C\u0451", st: "str", st2: "agi", m: 1.34, r: 3.5, d: "\u0414\u0435\u0440\u0436\u0438\u0442 \u0432\u0440\u0430\u0433\u0430 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438. \u0423\u0437\u043A\u043E, \u043D\u043E \u0434\u0430\u043B\u0435\u043A\u043E.", chain: [["spr1", 0.62, 0.25, 0.7, 1], ["spr2", 0.66, 0.17, 1.2, 1.1], ["spr3", 0.82, 0.3, 3.4, 1.45], ["spr4", 0.86, 0.34, 1, 1.7]] },
  hammer: { n: "\u0411\u043E\u0435\u0432\u043E\u0439 \u043C\u043E\u043B\u043E\u0442", st: "str", st2: "hp", m: 1.85, r: 2.6, sp: 0.9, stun: 0.18, d: "\u041B\u043E\u043C\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443 \u0438 \u0438\u043D\u043E\u0433\u0434\u0430 \u043E\u0433\u043B\u0443\u0448\u0430\u0435\u0442.", chain: [["ham1", 1, 0.44, 2, 1.2], ["ham2", 0.96, 0.4, 2, 1.3], ["ham3", 1.3, 0.6, 6.3, 2.1]] },
  bow: { n: "\u041B\u0443\u043A", st: "agi", st2: "per", m: 1.12, r: 17, ranged: "arrow", sp: 1, d: "\u0411\u044C\u0451\u0442 \u0438\u0437\u0434\u0430\u043B\u0438. \u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044E.", chain: [["bowS", 0.8, 0.42, 0.3, 1.15], ["bowS", 0.76, 0.4, 0.3, 1.15], ["bowF", 0.95, 0.5, 0.3, 1.8]] },
  staff: { n: "\u041F\u043E\u0441\u043E\u0445", st: "int", m: 1.18, r: 14, ranged: "bolt", mag: 1, d: "\u041C\u0430\u0433\u0438\u044F: \u0441\u0433\u0443\u0441\u0442\u043A\u0438 \u0441\u0438\u043B\u044B, \u043B\u0435\u0447\u0435\u043D\u0438\u0435, \u0441\u0442\u0438\u0445\u0438\u0438.", chain: [["stfC", 0.72, 0.28, 0.3, 1], ["stfD", 0.7, 0.26, 0.3, 1.05], ["stfB", 1.05, 0.5, 0.3, 1.7]] },
  tome: { n: "\u0424\u043E\u043B\u0438\u0430\u043D\u0442", st: "int", st2: "per", m: 1.05, r: 12, ranged: "rune", mag: 1, d: "\u0420\u0443\u043D\u044B \u0431\u044C\u044E\u0442 \u043F\u043E \u043F\u043B\u043E\u0449\u0430\u0434\u0438. \u0414\u043B\u044F \u043B\u044E\u0431\u0438\u0442\u0435\u043B\u0435\u0439 \u0434\u0443\u043C\u0430\u0442\u044C.", chain: [["tomC", 0.66, 0.24, 0.3, 0.95], ["tomD", 0.66, 0.23, 0.3, 1], ["tomB", 1, 0.5, 0.3, 1.6]] },
  scythe: { n: "\u041A\u043E\u0441\u0430", st: "str", st2: "int", m: 1.56, r: 3.1, sp: 0.97, leech: 0.03, d: "\u041E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0430\u0445 \u0438 \u0447\u0443\u0436\u0430\u044F \u0436\u0438\u0437\u043D\u044C \u0432 \u043F\u0440\u0438\u0434\u0430\u0447\u0443: \u043A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440 \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u043B\u0435\u0447\u0438\u0442.", chain: [["scy1", 0.84, 0.34, 3, 1.1], ["scy2", 0.82, 0.32, 3, 1.15], ["scy3", 1, 0.42, 6.3, 1.45], ["scy4", 1.1, 0.48, 2.2, 2.1]] },
  rapier: { n: "\u0420\u0430\u043F\u0438\u0440\u0430", st: "agi", st2: "per", m: 1.04, r: 2.75, sp: 1.12, crit: 0.08, d: "\u0423\u043A\u043E\u043B, \u0435\u0449\u0451 \u0443\u043A\u043E\u043B. \u041E\u0442\u0432\u0435\u0442\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E\u0441\u043B\u0435 \u043E\u0442\u0431\u0438\u0442\u043E\u0433\u043E \u2014 \u0441\u0430\u043C\u044B\u0439 \u0441\u0438\u043B\u044C\u043D\u044B\u0439.", chain: [["rap1", 0.4, 0.14, 0.9, 0.8], ["rap2", 0.38, 0.13, 0.9, 0.85], ["rap3", 0.46, 0.17, 1.6, 1.05], ["rap4", 0.56, 0.2, 0.9, 1.25], ["rap5", 0.76, 0.32, 1.1, 1.85]] },
  axes: { n: "\u041F\u0430\u0440\u043D\u044B\u0435 \u0442\u043E\u043F\u043E\u0440\u044B", st: "str", st2: "hp", m: 1.26, r: 2.15, sp: 1.02, d: "\u0414\u0432\u0430 \u0442\u043E\u043F\u043E\u0440\u0430 \u0438 \u043D\u0438\u043A\u0430\u043A\u0438\u0445 \u043F\u043B\u0430\u043D\u043E\u0432 \u043D\u0430 \u0437\u0430\u0449\u0438\u0442\u0443.", chain: [["axe1", 0.52, 0.2, 1.9, 1], ["axe2", 0.52, 0.2, 1.9, 1.05], ["axe3", 0.64, 0.26, 2.6, 1.35], ["axe4", 0.94, 0.4, 1.8, 2.1]] },
  fans: { n: "\u0411\u043E\u0435\u0432\u044B\u0435 \u0432\u0435\u0435\u0440\u0430", st: "agi", st2: "int", m: 1.06, r: 2.9, sp: 1.08, d: "\u0422\u0430\u043D\u0435\u0446 \u0441 \u043B\u0435\u0437\u0432\u0438\u044F\u043C\u0438: \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u043B\u0451\u0433\u043A\u0438\u0435 \u0432\u0437\u043C\u0430\u0445\u0438 \u0438 \u043F\u043E\u0440\u044B\u0432\u044B \u0432\u0435\u0442\u0440\u0430.", chain: [["fan1", 0.46, 0.17, 2.6, 0.85], ["fan2", 0.46, 0.17, 2.6, 0.9], ["fan3", 0.6, 0.24, 6.3, 1.15], ["fan4", 0.84, 0.36, 2.4, 1.75]] },
  chakram: { n: "\u0427\u0430\u043A\u0440\u0430\u043C\u044B", st: "agi", st2: "per", m: 1.08, r: 11, ranged: "disc", pierce: 1, d: "\u041A\u043E\u043B\u044C\u0446\u0430 \u043B\u0435\u0442\u044F\u0442 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0432 \u0440\u0443\u043A\u0443.", chain: [["chk1", 0.62, 0.24, 0.3, 0.95], ["chk2", 0.58, 0.22, 0.3, 1], ["chk3", 0.92, 0.42, 0.3, 1.65]] }
};
var WTK = Object.keys(WT);
var TN = ["\u0423\u0447\u0435\u043D\u0438\u0447\u0435\u0441\u043A", "\u0416\u0435\u043B\u0435\u0437\u043D", "\u0421\u0442\u0430\u043B\u044C\u043D", "\u0420\u0443\u043D\u043D", "\u041B\u0443\u043D\u043D", "\u0417\u0432\u0451\u0437\u0434\u043D"];
var TL = [1, 5, 10, 16, 22, 29];
var TC = [0, 220, 900, 3200, 9e3, 24e3];
var FORM = { fist: ["\u0438\u0435 \u043E\u0431\u043C\u043E\u0442\u043A\u0438", "\u044B\u0435 \u043A\u0430\u0441\u0442\u0435\u0442\u044B", "\u044B\u0435 \u043A\u0430\u0441\u0442\u0435\u0442\u044B", "\u044B\u0435 \u043A\u043E\u0433\u0442\u0438", "\u044B\u0435 \u043F\u0435\u0440\u0447\u0430\u0442\u043A\u0438", "\u044B\u0435 \u043A\u0443\u043B\u0430\u043A\u0438"], sword: "\u0438\u0439 \u043C\u0435\u0447 \u0441\u043E \u0449\u0438\u0442\u043E\u043C", great: "\u0438\u0439 \u0434\u0432\u0443\u0440\u0443\u0447\u043D\u0438\u043A", katana: "\u0430\u044F \u043A\u0430\u0442\u0430\u043D\u0430", daggers: "\u0438\u0435 \u043A\u0438\u043D\u0436\u0430\u043B\u044B", spear: "\u043E\u0435 \u043A\u043E\u043F\u044C\u0451", hammer: "\u0438\u0439 \u043C\u043E\u043B\u043E\u0442", bow: "\u0438\u0439 \u043B\u0443\u043A", staff: "\u0438\u0439 \u043F\u043E\u0441\u043E\u0445", tome: "\u0438\u0439 \u0444\u043E\u043B\u0438\u0430\u043D\u0442", scythe: "\u0430\u044F \u043A\u043E\u0441\u0430", rapier: "\u0430\u044F \u0440\u0430\u043F\u0438\u0440\u0430", axes: "\u0438\u0435 \u0442\u043E\u043F\u043E\u0440\u044B", fans: "\u0438\u0435 \u0432\u0435\u0435\u0440\u0430", chakram: "\u0438\u0435 \u0447\u0430\u043A\u0440\u0430\u043C\u044B" };
var MET = ["#9a8a74", "#8a92a0", "#c8d2e0", "#7fb8e8", "#d8d4ff", "#ffe2a0"];
var GEM = ["", "", "#ffd070", "#5ad0ff", "#b48aff", "#ff9a4a"];
var fix = (s2, k) => {
  let e = Array.isArray(FORM[k]) ? FORM[k][s2] : FORM[k];
  const a2 = TN[s2];
  if (s2) e = e.replace(/^ий /, "\u044B\u0439 ").replace(/^ие /, "\u044B\u0435 ");
  return a2 + e;
};
var ITEMS = {};
for (const k of WTK) for (let t = 0; t < 6; t++) ITEMS[k + t] = { n: fix(t, k), slot: "weapon", w: k, t, lv: TL[t], c: TC[t], r: [0, 0, 1, 2, 3, 3][t], atk: Math.round([4, 11, 20, 33, 48, 66][t] * WT[k].m ** 0.35), look: { m: MET[t], g: GEM[t] }, d: WT[k].d };
var U = (id, w, lv, r, n, d, atk, st, look, o = {}) => {
  ITEMS[id] = Object.assign({ n, slot: "weapon", w, t: 6, lv, c: 0, s: 800 * lv, r, atk, st, look, d, uniq: 1 }, o);
};
U("u_akio", "katana", 14, 4, "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0410\u043A\u0438\u043E", "\u0420\u0443\u043A\u043E\u044F\u0442\u044C \u0435\u0449\u0451 \u0442\u0451\u043F\u043B\u0430\u044F. \u041F\u0440\u0435\u0436\u043D\u0438\u0439 \u0445\u043E\u0437\u044F\u0438\u043D \u0434\u0432\u0438\u0433\u0430\u043B\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043C \u0433\u043E\u0440\u0438\u0442 \u0441\u043F\u0438\u0447\u043A\u0430.", 40, { spd: 0.06, crit: 0.06 }, { m: "#fff0c0", g: "#ffe04a" });
U("u_vorduk", "fist", 15, 4, "\u041A\u043E\u0433\u0442\u0438 \u0412\u043E\u0440\u0434\u0443\u043A\u0430", "\u041A\u043E\u0433\u0442\u0438 \u0432\u043E\u0436\u0430\u043A\u0430 \u0442\u0435\u043D\u0435\u0432\u044B\u0445 \u0432\u043E\u043B\u043A\u043E\u0432. \u0412 \u0442\u0435\u043C\u043D\u043E\u0442\u0435 \u0447\u0443\u0442\u044C \u0441\u043B\u044B\u0448\u043D\u043E \u0440\u044B\u0447\u0430\u0442.", 42, { crit: 0.05, dmg: 0.05 }, { m: "#3a3a4a", g: "#ffb020" });
U("u_kutan", "staff", 14, 4, "\u0422\u043E\u0442\u0435\u043C\u043D\u044B\u0439 \u043F\u043E\u0441\u043E\u0445 \u041A\u0443\u0442\u0430\u043D\u0430", "\u0428\u0430\u043C\u0430\u043D \u0431\u0435\u0437 \u0442\u043E\u0442\u0435\u043C\u0430 \u043D\u0435 \u043A\u043E\u043B\u0434\u043E\u0432\u0430\u043B. \u0412\u044B \u2014 \u0431\u0443\u0434\u0435\u0442\u0435.", 38, { mp: 0.12 }, { m: "#c8b878", g: "#ff4a2a" });
U("u_graz", "tome", 9, 3, "\u0417\u0430\u043F\u0438\u0441\u043A\u0438 \u0413\u0440\u0430\u0437\u2019\u0417\u0430\u0437\u0430", "\u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u2014 \u0440\u0435\u0446\u0435\u043F\u0442\u044B \u043F\u043E\u0445\u043B\u0451\u0431\u043A\u0438. \u0412\u0442\u043E\u0440\u0430\u044F \u043B\u0443\u0447\u0448\u0435 \u0431\u044B \u0442\u043E\u0436\u0435 \u0431\u044B\u043B\u0430 \u0438\u043C\u0438.", 27, { mp: 0.1 }, { m: "#6a8a4a", g: "#7aff6a" });
U("u_urfeya", "spear", 11, 4, "\u0413\u0430\u0440\u043F\u0443\u043D \u0423\u0440\u0444\u0435\u0438", "\u041C\u043E\u043A\u0440\u044B\u0439 \u0434\u0430\u0436\u0435 \u0432 \u043F\u0443\u0441\u0442\u044B\u043D\u0435.", 34, { hp: 0.06 }, { m: "#6ac8a8", g: "#5affd0" });
U("u_krok", "hammer", 13, 4, "\u0427\u0435\u043B\u044E\u0441\u0442\u044C \u041A\u0440\u043E\u043A\u0430", "\u041A\u043E\u0439 \u043D\u043E\u0441\u0438\u043B \u0435\u0451 \u0441 \u0433\u043E\u0440\u0434\u043E\u0441\u0442\u044C\u044E. \u0422\u0435\u043F\u0435\u0440\u044C \u043D\u043E\u0441\u0438\u0442\u0435 \u0432\u044B.", 44, { hp: 0.08 }, { m: "#6a8a5a", g: "#3a8aff" });
U("u_golem", "hammer", 8, 3, "\u0421\u0435\u0440\u0434\u0446\u0435 \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u0430", "\u041A\u0430\u043C\u0435\u043D\u043D\u043E\u0435, \u043D\u043E \u0431\u044C\u0451\u0442\u0441\u044F.", 24, { def: 6 }, { m: "#a8a0b8", g: "#7fdcff" });
U("u_enar", "bow", 13, 4, "\u041B\u0443\u043A \u042D\u043D\u0430\u0440\u0438\u043E\u043D\u0430", "\u0413\u043E\u0432\u043E\u0440\u044F\u0442, \u043C\u0438\u0440 \u0441\u0442\u043E\u044F\u043B, \u0430 \u0441\u0442\u0440\u0435\u043B\u044B \u043B\u0435\u0442\u0435\u043B\u0438.", 38, { crit: 0.07 }, { m: "#c8d890", g: "#b07aff" });
U("u_padal", "great", 18, 4, "\u0421\u0435\u043A\u0430\u0447 \u041F\u0430\u0434\u0430\u043B\u044C\u0449\u0438\u043A\u0430", "\u0422\u044F\u0436\u0451\u043B\u044B\u0439, \u0437\u0430\u0437\u0443\u0431\u0440\u0435\u043D\u043D\u044B\u0439, \u0437\u043B\u043E\u0439.", 58, { dmg: 0.08 }, { m: "#6a3a3a", g: "#ff3a4a" });
U("u_pack", "daggers", 24, 4, "\u041A\u043B\u044B\u043A\u0438 \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0432\u043E\u0436\u0430\u043A\u0430", "\u041E\u043D \u0432\u0435\u043A\u0430\u043C\u0438 \u0436\u0434\u0430\u043B \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u043E\u0441\u0442\u043E\u0438\u043D.", 62, { crit: 0.1, spd: 0.05 }, { m: "#b8a8e8", g: "#8a5aff" });
U("u_satsu", "sword", 20, 4, "\u041E\u0441\u043A\u043E\u043B\u043E\u043A \u0421\u0430\u0446\u0443", "\u0412 \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0438 \u0443\u043B\u044B\u0431\u0430\u0435\u0442\u0441\u044F \u043D\u0435 \u0432\u0430\u0448\u0435 \u043B\u0438\u0446\u043E.", 60, { dmg: 0.06, leech: 0.04 }, { m: "#3a2028", g: "#ff2a3a" });
U("u_crab", "axes", 17, 4, "\u041A\u043B\u0435\u0448\u043D\u0438 \u041F\u0430\u043D\u0446\u0438\u0440\u043D\u0438\u043A\u0430", "\u041F\u0430\u0440\u0430. \u041B\u0435\u0432\u0430\u044F \u0447\u0443\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u0440\u0430\u0432\u043E\u0439, \u043A\u0430\u043A \u0438 \u0431\u044B\u043B\u0430.", 50, { def: 10, crit: 0.05 }, { m: "#c84a3a", g: "#ffd0a0" });
U("u_capt", "rapier", 17, 4, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u0438\u043A\u0430\u0437", "\u0428\u043F\u0430\u0433\u0430 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430 \u0413\u043D\u0438\u043B\u043E\u0437\u0443\u0431\u0430. \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0434\u043E \u0441\u0438\u0445 \u043F\u043E\u0440 \u0441\u043B\u0443\u0448\u0430\u0435\u0442\u0441\u044F.", 54, { crit: 0.08, leech: 0.03 }, { m: "#6ac0a8", g: "#7affd8" });
U("u_yeti", "fist", 29, 4, "\u0420\u0443\u043A\u0430\u0432\u0438\u0446\u044B \u0421\u043D\u0435\u0436\u043D\u043E\u0433\u043E \u0441\u0442\u0430\u0440\u0446\u0430", "\u0411\u0435\u043B\u044B\u0439 \u043C\u0435\u0445, \u043F\u043E\u0434 \u043D\u0438\u043C \u043B\u0451\u0434, \u043F\u043E\u0434\u043E \u043B\u044C\u0434\u043E\u043C \u043A\u0443\u043B\u0430\u043A.", 86, { hp: 0.1, stun: 0.05 }, { m: "#e8f2ff", g: "#8adcff" });
U("u_frost", "hammer", 29, 4, "\u0421\u0435\u0440\u0434\u0446\u0435 \u043B\u0435\u0434\u043D\u0438\u043A\u0430", "\u0411\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E. \u0422\u0435\u043F\u0435\u0440\u044C \u0431\u044C\u0451\u0442 \u0434\u0440\u0443\u0433\u0438\u043C\u0438.", 94, { hp: 0.08, dmg: 0.06 }, { m: "#a8dcff", g: "#5ac8ff" });
U("u_scorp", "spear", 37, 4, "\u0416\u0430\u043B\u043E \u041A\u0440\u0430\u0441\u043D\u043E\u0439 \u043C\u0430\u0442\u0435\u0440\u0438", "\u0414\u043B\u0438\u043D\u043D\u043E\u0435, \u0433\u043D\u0443\u0442\u043E\u0435, \u0438 \u043B\u0443\u0447\u0448\u0435 \u043D\u0435 \u043A\u0430\u0441\u0430\u0442\u044C\u0441\u044F \u043E\u0441\u0442\u0440\u0438\u044F.", 112, { crit: 0.09, dmg: 0.06 }, { m: "#8a2a1a", g: "#a8ff5a" });
U("u_web", "rapier", 30, 4, "\u0425\u0435\u043B\u0438\u0446\u0435\u0440\u0430", "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F. \u0420\u0430\u043D\u0443 \u0432\u0438\u0434\u043D\u043E \u0440\u0430\u043D\u044C\u0448\u0435, \u0447\u0435\u043C \u043A\u043B\u0438\u043D\u043E\u043A.", 96, { crit: 0.08, spd: 0.05 }, { m: "#c8f0ff", g: "#7ad8ff" });
U("u_ant", "axes", 38, 4, "\u0416\u0432\u0430\u043B\u044B \u0441\u0442\u0440\u0430\u0436\u0430", "\u0418\u0445 \u0431\u044B\u043B\u043E \u0447\u0435\u0442\u044B\u0440\u0435. \u0414\u0432\u0435 \u043E\u043D \u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0441\u0435\u0431\u0435.", 116, { dmg: 0.08, leech: 0.02 }, { m: "#7a4a9a", g: "#b8ff4a" });
U("u_maw", "scythe", 40, 4, "\u0417\u0443\u0431 \u043F\u043E\u0436\u0438\u0440\u0430\u0442\u0435\u043B\u044F", "\u0421\u0435\u043C\u044C \u043F\u0435\u0447\u0430\u0442\u0435\u0439 \u0434\u0435\u0440\u0436\u0430\u043B\u0438 \u0442\u043E\u0433\u043E, \u0447\u0435\u0439 \u044D\u0442\u043E \u0437\u0443\u0431.", 134, { dmg: 0.1, crit: 0.05 }, { m: "#e8d8b0", g: "#c86aff" });
U("u_phar", "staff", 39, 4, "\u041F\u043E\u0441\u043E\u0445 \u0446\u0430\u0440\u044F \u0431\u0435\u0437 \u0438\u043C\u0435\u043D\u0438", "\u0418\u043C\u044F \u0441\u0442\u0451\u0440\u043B\u0438 \u043E\u0442\u043E\u0432\u0441\u044E\u0434\u0443, \u043A\u0440\u043E\u043C\u0435 \u044D\u0442\u043E\u0433\u043E \u043F\u043E\u0441\u043E\u0445\u0430. \u041D\u043E \u0438 \u0442\u0443\u0442 \u043D\u0435 \u043F\u0440\u043E\u0447\u0435\u0441\u0442\u044C.", 122, { mp: 0.15, mag: 0.08 }, { m: "#e8c050", g: "#4ae0ff" });
U("u_phar2", "tome", 39, 4, "\u041A\u043D\u0438\u0433\u0430 \u043C\u0451\u0440\u0442\u0432\u044B\u0445 \u0447\u0430\u0441\u043E\u0432", "\u0427\u0438\u0442\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0432 \u043B\u044E\u0431\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443.", 118, { mag: 0.1, cdr: 0.06 }, { m: "#c8a050", g: "#ffd84a" });
U("u_demon", "great", 30, 4, "\u0414\u043E\u0433\u043E\u0432\u043E\u0440 \u0434\u0435\u043C\u043E\u043D\u0430", "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u0432\u043D\u0438\u0437\u0443 \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442. \u0412\u0430\u0448\u0430.", 96, { dmg: 0.1, leech: 0.05 }, { m: "#2a1418", g: "#ff5a1a" });
U("u_garden", "staff", 12, 4, "\u041B\u043E\u0437\u0430 \u0427\u0430\u0440\u043D\u044D\u043B\u044F", "\u0411\u043E\u0433 \u043F\u043B\u043E\u0434\u043E\u0440\u043E\u0434\u0438\u044F \u043D\u0435 \u043E\u0431\u0438\u0434\u0438\u0442\u0441\u044F. \u041D\u0430\u0432\u0435\u0440\u043D\u043E\u0435.", 34, { heal: 0.2 }, { m: "#7a9a4a", g: "#ffb0e0" });
U("u_shade", "katana", 21, 4, "\u041B\u0435\u0437\u0432\u0438\u0435 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u0442\u0435\u043D\u0438", "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0441\u0435\u0431\u044F \u2014 \u043F\u043E\u043B\u0434\u0435\u043B\u0430. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u2014 \u043E\u0442\u043E\u0431\u0440\u0430\u0442\u044C \u0443 \u0441\u0435\u0431\u044F \u043C\u0435\u0447.", 62, { crit: 0.08 }, { m: "#1a1a24", g: "#8a8aff" });
U("u_two", "daggers", 27, 4, "\u041B\u0438\u0446\u0430 \u0414\u0432\u0443\u043B\u0438\u043A\u043E\u0433\u043E", "\u041E\u0434\u043D\u043E \u0441\u043C\u0435\u0451\u0442\u0441\u044F, \u0434\u0440\u0443\u0433\u043E\u0435 \u043F\u043B\u0430\u0447\u0435\u0442. \u0420\u0435\u0436\u0443\u0442 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E.", 78, { crit: 0.08, dmg: 0.05 }, { m: "#e8e0d0", g: "#ff4aa0" });
U("u_tower", "fist", 25, 4, "\u041A\u0443\u043B\u0430\u043A\u0438 \u0421\u0443\u0434\u044C\u0431\u044B", "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0442\u0435\u043C, \u043A\u0442\u043E \u043F\u043E\u0434\u043D\u044F\u043B\u0441\u044F \u0432\u044B\u0448\u0435 \u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u043E\u0433\u043E \u044D\u0442\u0430\u0436\u0430.", 70, { dmg: 0.08, spd: 0.05 }, { m: "#ffd070", g: "#6ae0ff" });
U("u_reap", "scythe", 10, 4, "\u0416\u043D\u0435\u0446 \u0413\u0440\u0430\u0437\u2019\u0417\u0430\u0437\u0430", "\u041D\u0435\u043A\u0440\u043E\u043C\u0430\u043D\u0442 \u043A\u043E\u0441\u0438\u043B \u0435\u044E \u043D\u0435 \u0442\u0440\u0430\u0432\u0443.", 32, { leech: 0.04 }, { m: "#4a5a44", g: "#7aff6a" });
U("u_moonreap", "scythe", 28, 4, "\u041F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446 \u041A\u0430\u043B\u0438\u0434\u043E\u0440\u0430", "\u0421\u0442\u0430\u043B\u044C \u0442\u0451\u043C\u043D\u0430\u044F, \u0430 \u043A\u0440\u0430\u0439 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F, \u043A\u0430\u043A \u043A\u0440\u0430\u0439 \u043B\u0443\u043D\u044B.", 86, { crit: 0.06, leech: 0.03 }, { m: "#23203a", g: "#b48aff" });
U("u_thorn", "rapier", 12, 4, "\u0428\u0438\u043F \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u044B", "\u0414\u043B\u0438\u043D\u043D\u044B\u0439, \u043F\u0440\u044F\u043C\u043E\u0439 \u0438 \u043E\u0447\u0435\u043D\u044C \u0437\u043B\u043E\u0439.", 35, { crit: 0.08 }, { m: "#8aa05a", g: "#ff7ab0" });
U("u_duel", "rapier", 26, 4, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0441\u043B\u043E\u0432\u043E", "\u0421\u043F\u043E\u0440 \u043E\u043A\u043E\u043D\u0447\u0435\u043D.", 74, { crit: 0.1, spd: 0.04 }, { m: "#e8e4d8", g: "#6ad0ff" });
U("u_horde", "axes", 16, 4, "\u042F\u0440\u043E\u0441\u0442\u044C \u043E\u0440\u0434\u044B", "\u041E\u0440\u0434\u0430 \u0443\u0448\u043B\u0430, \u044F\u0440\u043E\u0441\u0442\u044C \u043E\u0441\u0442\u0430\u043B\u0430\u0441\u044C.", 50, { dmg: 0.08 }, { m: "#5a4636", g: "#ff6a2a" });
U("u_twins", "axes", 31, 4, "\u0411\u043B\u0438\u0437\u043D\u0435\u0446\u044B \u041C\u0430\u043B\u2019\u041A\u0445\u043E\u0440\u0430", "\u041E\u043D\u0438 \u0441\u043F\u043E\u0440\u044F\u0442, \u043A\u0442\u043E \u0443\u0434\u0430\u0440\u0438\u0442 \u043F\u0435\u0440\u0432\u044B\u043C.", 98, { dmg: 0.1, hp: 0.05 }, { m: "#2a1a1c", g: "#ff3a2a" });
U("u_petal", "fans", 15, 4, "\u041A\u0440\u044B\u043B\u044C\u044F \u043C\u043E\u0442\u044B\u043B\u044C\u043A\u0430", "\u041B\u0451\u0433\u043A\u0438\u0435, \u043A\u0430\u043A \u0438\u0437\u0432\u0438\u043D\u0435\u043D\u0438\u0435.", 46, { spd: 0.06, crit: 0.05 }, { m: "#f4d8e8", g: "#ff8ad0" });
U("u_storm", "fans", 27, 4, "\u0413\u043E\u043B\u043E\u0441 \u0431\u0443\u0440\u0438", "\u041E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445 \u2014 \u0438 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u0443\u043B\u0438\u0446\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043E\u043A\u043D\u0430.", 78, { mp: 0.1, dmg: 0.06 }, { m: "#26384a", g: "#6af0ff" });
U("u_sun", "chakram", 18, 4, "\u0414\u0432\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430", "\u0423\u0442\u0440\u043E \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0434\u0432\u0430\u0436\u0434\u044B. \u0414\u043B\u044F \u043A\u043E\u0433\u043E-\u0442\u043E \u2014 \u043D\u0438 \u0440\u0430\u0437\u0443.", 52, { crit: 0.07 }, { m: "#ffd890", g: "#ff9a3a" });
U("u_void", "chakram", 29, 4, "\u041A\u043E\u043B\u044C\u0446\u0430 \u043F\u0443\u0441\u0442\u043E\u0442\u044B", "\u0412\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u043B\u044C\u0446\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435\u0442. \u0421\u043E\u0432\u0441\u0435\u043C \u043D\u0438\u0447\u0435\u0433\u043E.", 84, { crit: 0.08, dmg: 0.06 }, { m: "#1c1a2a", g: "#a06aff" });
var PERK = {
  spark: ["\u0418\u0441\u043A\u0440\u0430", "\u043A\u0430\u0436\u0434\u044B\u0439 \u0448\u0435\u0441\u0442\u043E\u0439 \u0443\u0434\u0430\u0440 \u0431\u044C\u0451\u0442 \u043C\u043E\u043B\u043D\u0438\u0435\u0439 \u043F\u043E \u0442\u0440\u0451\u043C \u0432\u0440\u0430\u0433\u0430\u043C \u0440\u044F\u0434\u043E\u043C", "#8fd8ff"],
  frost: ["\u0418\u043D\u0435\u0439", "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0435\u0440\u0438\u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432", "#a8e8ff"],
  ember: ["\u0423\u0433\u043E\u043B\u044C", "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0435\u0440\u0438\u0438 \u043F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442 \u043D\u0430 4 \u0441", "#ff8a3a"],
  venom: ["\u042F\u0434", "\u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u043E\u0442\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043D\u0430 5 \u0441", "#9aff5a"],
  drain: ["\u0416\u0430\u0436\u0434\u0430", "\u0434\u043E\u0431\u0438\u0442\u044B\u0439 \u0432\u0440\u0430\u0433 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 6% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", "#ff5a6a"],
  quake: ["\u0413\u0443\u043B", "\u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432\u043E\u043B\u043D\u043E\u0439 \u043D\u0430 4 \u043C\u0435\u0442\u0440\u0430", "#ffc070"],
  gale: ["\u041F\u043E\u0440\u044B\u0432", "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0435\u0440\u0438\u0438 \u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0437 \u043D\u0430 9 \u043C\u0435\u0442\u0440\u043E\u0432", "#d8f4ff"],
  bastion: ["\u041E\u043F\u043B\u043E\u0442", "\u043E\u0442\u0431\u0438\u0442\u044B\u0439 \u0443\u0434\u0430\u0440 \u0434\u0430\u0451\u0442 \u0449\u0438\u0442 \u043D\u0430 10% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", "#ffe8a0"],
  echo: ["\u042D\u0445\u043E", "\u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u044F\u0442\u044B\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F \u0432\u043F\u043E\u043B\u0441\u0438\u043B\u044B", "#c8a8ff"],
  hunt: ["\u041E\u0445\u043E\u0442\u0430", "+25% \u0443\u0440\u043E\u043D\u0430, \u043F\u043E\u043A\u0430 \u0441\u0442\u043E\u0439\u043A\u0430 \u0432\u0440\u0430\u0433\u0430 \u0441\u043B\u043E\u043C\u0430\u043D\u0430", "#ffd84a"],
  star: ["\u0417\u0432\u0435\u0437\u0434\u043E\u043F\u0430\u0434", "\u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u043C\u043E\u0436\u0435\u0442 \u0443\u0440\u043E\u043D\u0438\u0442\u044C \u043D\u0430 \u0432\u0440\u0430\u0433\u0430 \u0437\u0432\u0435\u0437\u0434\u0443", "#fff0a0"],
  blood: ["\u041A\u0440\u043E\u0432\u044C \u0437\u0430 \u043A\u0440\u043E\u0432\u044C", "\u0447\u0435\u043C \u043C\u0435\u043D\u044C\u0448\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0443\u0434\u0430\u0440, \u0434\u043E +30%", "#ff3a4a"]
};
{
  const PKT = { fist: ["quake", "drain", "echo"], sword: ["bastion", "gale", "star"], great: ["quake", "ember", "blood"], katana: ["gale", "hunt", "spark"], daggers: ["venom", "echo", "drain"], spear: ["frost", "gale", "hunt"], hammer: ["quake", "spark", "bastion"], bow: ["ember", "star", "frost"], staff: ["spark", "ember", "star"], tome: ["frost", "echo", "spark"], scythe: ["drain", "venom", "blood"], rapier: ["bastion", "hunt", "spark"], axes: ["blood", "ember", "drain"], fans: ["gale", "frost", "spark"], chakram: ["echo", "spark", "star"] };
  for (const k of WTK) for (let i = 0; i < 3; i++) ITEMS[k + (i + 3)].pk = PKT[k][i];
  const UP = { u_akio: "spark", u_vorduk: "drain", u_kutan: "ember", u_graz: "venom", u_urfeya: "frost", u_krok: "quake", u_golem: "bastion", u_enar: "star", u_padal: "blood", u_pack: "echo", u_satsu: "hunt", u_demon: "ember", u_garden: "venom", u_shade: "gale", u_two: "venom", u_tower: "quake", u_reap: "drain", u_moonreap: "gale", u_thorn: "venom", u_duel: "bastion", u_horde: "blood", u_twins: "ember", u_petal: "gale", u_storm: "spark", u_sun: "star", u_void: "echo" };
  for (const k in UP) if (ITEMS[k]) ITEMS[k].pk = UP[k];
}
var SLOTS = { weapon: "\u041E\u0440\u0443\u0436\u0438\u0435", head: "\u0413\u043E\u043B\u043E\u0432\u0430", body: "\u0414\u043E\u0441\u043F\u0435\u0445", hands: "\u0420\u0443\u043A\u0438", feet: "\u041E\u0431\u0443\u0432\u044C", back: "\u041F\u043B\u0430\u0449", neck: "\u0428\u0435\u044F", waist: "\u041F\u043E\u044F\u0441", ring: "\u041A\u043E\u043B\u044C\u0446\u043E" };
var A = (id, slot, lv, r, n, d, st, look, o = {}) => {
  ITEMS[id] = Object.assign({ n, slot, lv, r, c: Math.round((60 + lv * lv * 9) * [1, 1.7, 3, 6, 10][r]), st, look, d }, o);
};
var plate = (m, t, gm, c = "#4a4a56") => [["jacket", { open: 0, slv: 3, off: 0.012, tex: { a: c, b: c, style: "stitch" } }], ["tails", { open: 0, hem: 0.7, flare: 0.075, tex: { a: c, b: c, style: "edge", trim: t } }], ["plate", { metal: m, trim: t }], ["pauldron", { metal: m, trim: t, gem: gm, plates: 4 }], ["hipArmor", { metal: m }]];
A("b_leather", "body", 2, 0, "\u041A\u043E\u0436\u0430\u043D\u044B\u0439 \u0436\u0438\u043B\u0435\u0442", "\u0414\u0443\u0431\u043B\u0451\u043D\u0430\u044F \u043A\u043E\u0436\u0430. \u041F\u0430\u0445\u043D\u0435\u0442 \u0447\u0435\u0441\u0442\u043D\u044B\u043C \u0442\u0440\u0443\u0434\u043E\u043C.", { def: 4 }, { g: [["jacket", { open: 0.34, slv: 0, hem: 0.05, btn: 1, off: 0.02, tex: { a: "#7a4f30", b: "#7a4f30", style: "edge", trim: "#d8a850" } }], ["pauldron", { sides: [1], metal: "#7a4a2a", trim: "#d8a850", plates: 3 }]] });
A("b_ranger", "body", 6, 1, "\u041A\u0443\u0440\u0442\u043A\u0430 \u0441\u043B\u0435\u0434\u043E\u043F\u044B\u0442\u0430", "\u041A\u0430\u0440\u043C\u0430\u043D\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u0432\u0435\u0449\u0435\u0439.", { def: 7, crit: 0.02 }, { g: [["jacket", { open: 0.3, slv: 3, hem: 0.06, btn: 1, tex: { a: "#4a5a34", b: "#4a5a34", style: "edge", trim: "#c8b070" } }], ["pauldron", { sides: [-1], metal: "#4a5a34", trim: "#c8b070", plates: 3 }], ["satchel", { col: "#7a4f2e" }]] });
A("b_iron", "body", 8, 1, "\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u043D\u0430\u0433\u0440\u0443\u0434\u043D\u0438\u043A", "\u0414\u0435\u0440\u0436\u0438\u0442 \u0443\u0434\u0430\u0440. \u0418 \u0445\u043E\u0437\u044F\u0438\u043D\u0430 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.", { def: 13, spd: -0.02 }, { g: plate("#8a92a0", "#c8a060", 0, "#5a4434") }, { heavy: 1 });
A("b_robe", "body", 8, 1, "\u041C\u0430\u043D\u0442\u0438\u044F \u0443\u0447\u0435\u043D\u0438\u043A\u0430", "\u041F\u0435\u0440\u0432\u0430\u044F \u043C\u0430\u043D\u0442\u0438\u044F \u2014 \u0441\u0430\u043C\u0430\u044F \u043B\u044E\u0431\u0438\u043C\u0430\u044F.", { def: 4, mp: 0.1, mag: 0.04 }, { g: [["jacket", { open: 0, slv: 3, wide: 0.06, tex: { a: "#2a4a8a", b: "#2a4a8a", style: "edge", trim: "#e8d08a" } }], ["tails", { open: 0.1, hem: 0.2, flare: 0.12, tex: { a: "#2a4a8a", b: "#3f65b0", style: "edge", trim: "#e8d08a" } }], ["mantle", { open: 0.3, drop: 0.14, wide: 0.06, tex: { a: "#2a4a8a", b: "#3f65b0", style: "edge", trim: "#e8d08a" } }]] });
A("b_steel", "body", 14, 2, "\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u043E\u0441\u043F\u0435\u0445", "\u041A\u043E\u0432\u0430\u043D \u043F\u043E \u043C\u0435\u0440\u043A\u0435 \u2014 \u043F\u043E \u0447\u044C\u0435\u0439, \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E.", { def: 22, hp: 0.05, spd: -0.03 }, { g: plate("#c8d2e0", "#ffd070", "#5ad0ff", "#2f4470") }, { heavy: 1 });
A("b_shadow", "body", 14, 2, "\u041E\u0434\u0435\u0436\u0434\u044B \u0442\u0435\u043D\u0435\u0432\u043E\u0433\u043E \u0432\u043E\u043B\u043A\u0430", "\u041C\u0435\u0445 \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u043D\u0435 \u0443\u0441\u043F\u0435\u043B \u0443\u0431\u0435\u0436\u0430\u0442\u044C.", { def: 11, spd: 0.03, crit: 0.03 }, { g: [["jacket", { open: 0.3, slv: 3, tex: { a: "#2a2a3a", b: "#2a2a3a", style: "edge", trim: "#8a8a9a" } }], ["tails", { open: 0.5, hem: 0.45, flare: 0.1, tex: { a: "#2a2a3a", b: "#3a3a52", style: "ragged", trim: "#8a8a9a" } }], ["mantle", { open: 0.26, drop: 0.18, wide: 0.09, tex: { a: "#2a2a3a", b: "#3a3a52", style: "ragged" } }], ["belt", { col: "#2a2018", metal: "#8a8a9a" }]] });
A("b_mage", "body", 16, 2, "\u041C\u0430\u043D\u0442\u0438\u044F \u041A\u0438\u043B\u043B\u0438\u0430\u043D\u0430", "\u041A\u043E\u043F\u0438\u044F. \u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u041A\u0438\u043B\u043B\u0438\u0430\u043D \u043D\u0435 \u043E\u0442\u0434\u0430\u0451\u0442 \u0434\u0430\u0436\u0435 \u043F\u043E\u0441\u0442\u0438\u0440\u0430\u0442\u044C.", { def: 8, mp: 0.16, mag: 0.08 }, { g: [["jacket", { open: 0.16, slv: 3, wide: 0.085, lining: "#7a2a4a", tex: { a: "#2a2150", b: "#2a2150", style: "noble", trim: "#d9b25a" } }], ["tails", { open: 0.16, hem: 0.07, flare: 0.16, lining: "#7a2a4a", tex: { a: "#2a2150", b: "#4a2f86", style: "noble", trim: "#d9b25a", gem: "#c87aff", n: 7, stars: 1 } }], ["mantle", { open: 0.24, drop: 0.17, wide: 0.085, point: 0.05, lining: "#7a2a4a", tex: { a: "#2a2150", b: "#3f2c78", style: "noble", trim: "#d9b25a", gem: "#c87aff", n: 9 } }], ["collar", { h: 0.1, open: 0.6, flare: 0.055, lining: "#7a2a4a", tex: { a: "#2a2150", style: "edge", trim: "#d9b25a" } }]] });
A("b_rune", "body", 22, 3, "\u0420\u0443\u043D\u043D\u044B\u0435 \u043B\u0430\u0442\u044B", "\u0420\u0443\u043D\u044B \u0441\u0432\u0435\u0442\u044F\u0442\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0445\u043E\u0437\u044F\u0438\u043D\u0443 \u0441\u0442\u0440\u0430\u0448\u043D\u043E.", { def: 34, hp: 0.08, spd: -0.02 }, { g: plate("#6a8ab8", "#bfe6ff", "#5ad0ff", "#232a4e") }, { heavy: 1 });
A("b_pack", "body", 23, 3, "\u0428\u043A\u0443\u0440\u0430 \u0432\u043E\u0436\u0430\u043A\u0430", "\u0422\u0451\u043F\u043B\u0430\u044F. \u0418\u043D\u043E\u0433\u0434\u0430 \u0432\u0437\u0434\u044B\u0445\u0430\u0435\u0442.", { def: 18, crit: 0.05, dmg: 0.04 }, { g: [["jacket", { open: 0.4, slv: 1, hem: 0.06, tex: { a: "#4a4458", b: "#4a4458", style: "edge", trim: "#b8a8e8" } }], ["mantle", { open: 0.3, drop: 0.2, wide: 0.1, tex: { a: "#4a4458", b: "#6a6480", style: "ragged" } }], ["pauldron", { metal: "#5a4a78", trim: "#b8a8e8", gem: "#8a5aff" }]] });
A("b_star", "body", 24, 3, "\u0417\u0432\u0451\u0437\u0434\u043D\u0430\u044F \u0440\u0438\u0437\u0430", "\u0421\u0448\u0438\u0442\u0430 \u043D\u043E\u0447\u044C\u044E, \u043F\u0440\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u044B\u0445 \u0441\u0432\u0435\u0447\u0430\u0445.", { def: 13, mp: 0.24, mag: 0.14 }, { g: [["jacket", { open: 0, slv: 3, wide: 0.09, lining: "#c8d8ff", tex: { a: "#141a3a", b: "#141a3a", style: "noble", trim: "#e8e0ff" } }], ["tails", { open: 0.2, hem: 0.05, flare: 0.19, lining: "#c8d8ff", tex: { a: "#141a3a", b: "#2a3a7a", style: "noble", trim: "#e8e0ff", gem: "#bfe6ff", n: 8, stars: 1 } }], ["mantle", { open: 0.2, drop: 0.2, wide: 0.09, point: 0.06, lining: "#c8d8ff", tex: { a: "#141a3a", b: "#2a3a7a", style: "noble", trim: "#e8e0ff", gem: "#bfe6ff", n: 8, stars: 1 } }], ["brooch", { gem: "#bfe6ff" }]] });
A("b_demon", "body", 30, 4, "\u041F\u0430\u043D\u0446\u0438\u0440\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", "\u041D\u043E\u0441\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E. \u0421\u043D\u0438\u043C\u0430\u0442\u044C \u2014 \u043F\u043E \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044E.", { def: 48, hp: 0.1, dmg: 0.06 }, { g: plate("#2a1a20", "#ff7a3a", "#ff3a1a", "#3a1218") }, { heavy: 1, uniq: 1, c: 0, s: 2e4 });
A("b_fate", "body", 28, 4, "\u041E\u0434\u0435\u044F\u043D\u0438\u0435 \u0410\u0444\u043E\u043D\u0435\u0441\u044B", "\u0411\u043E\u0433\u0438\u043D\u044F \u0441\u0443\u0434\u044C\u0431\u044B \u043E\u0446\u0435\u043D\u0438\u043B\u0430 \u0432\u0430\u0448\u0435 \u0443\u043F\u0440\u044F\u043C\u0441\u0442\u0432\u043E.", { def: 24, mp: 0.2, mag: 0.12, crit: 0.05 }, { g: [["jacket", { open: 0.2, slv: 3, wide: 0.08, lining: "#5ad0ff", tex: { a: "#f0f4ff", b: "#f0f4ff", style: "noble", trim: "#ffd070" } }], ["tails", { open: 0.3, hem: 0.08, flare: 0.18, lining: "#5ad0ff", tex: { a: "#f0f4ff", b: "#c8dcff", style: "noble", trim: "#ffd070", gem: "#5ad0ff", n: 8 } }], ["mantle", { open: 0.24, drop: 0.2, wide: 0.08, point: 0.05, lining: "#5ad0ff", tex: { a: "#f0f4ff", b: "#c8dcff", style: "noble", trim: "#ffd070", gem: "#5ad0ff", n: 9 } }], ["sash", { col: "#5a8ae0" }]] }, { uniq: 1, c: 0, s: 18e3 });
A("h_tri", "head", 13, 2, "\u041C\u043E\u0440\u0441\u043A\u0430\u044F \u043A\u043E\u0441\u044B\u043D\u043A\u0430", "\u0414\u0435\u0440\u0436\u0438\u0442\u0441\u044F \u0432 \u043B\u044E\u0431\u043E\u0439 \u0448\u0442\u043E\u0440\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u043D\u0430 \u043F\u0440\u0435\u0436\u043D\u0435\u043C \u0445\u043E\u0437\u044F\u0438\u043D\u0435.", { crit: 0.03, stam: 15 }, { hw: [["kerchief", { col: "#a8323a" }], ["eyepatch", {}]] });
A("b_sea", "body", 15, 2, "\u041F\u0440\u043E\u0441\u043E\u043B\u0435\u043D\u043D\u044B\u0439 \u043A\u0430\u043C\u0437\u043E\u043B", "\u0421\u043E\u043B\u044C \u043D\u0435 \u043E\u0442\u0441\u0442\u0438\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u0418 \u043D\u0435 \u043D\u0430\u0434\u043E.", { def: 14, crit: 0.03, coin: 0.05 }, { g: [["jacket", { open: 0.4, slv: 3, wide: 0.08, btn: 1, lining: "#7a2a24", tex: { a: "#2a4a5a", b: "#2a4a5a", style: "noble", trim: "#d8b45a" } }], ["tails", { open: 0.5, hem: 0.4, hemBack: 0.22, flare: 0.13, lining: "#7a2a24", tex: { a: "#2a4a5a", b: "#223c4a", style: "noble", trim: "#d8b45a", gem: "#d8b45a", n: 6 } }], ["sash", { col: "#a8323a" }], ["belt", { col: "#3a2014", metal: "#d8b45a" }]] });
A("r_pearl", "ring", 12, 2, "\u041A\u043E\u043B\u044C\u0446\u043E \u0441 \u0436\u0435\u043C\u0447\u0443\u0436\u0438\u043D\u043E\u0439", "\u0412\u043D\u0443\u0442\u0440\u0438 \u0442\u0438\u0445\u043E \u0448\u0443\u043C\u0438\u0442 \u043F\u0440\u0438\u0431\u043E\u0439.", { hp: 0.04, luck: 6 }, { g: [["fring", { col: "#f4ecff" }]] });
A("b_furc", "body", 25, 3, "\u0428\u0443\u0431\u0430 \u043F\u0435\u0440\u0435\u0432\u0430\u043B\u0430", "\u0412 \u043D\u0435\u0439 \u043D\u0435 \u0441\u0442\u0440\u0430\u0448\u043D\u0430 \u0434\u0430\u0436\u0435 \u0447\u0443\u0436\u0430\u044F \u0437\u0438\u043C\u0430.", { def: 26, hp: 0.1 }, { g: [["jacket", { open: 0.2, slv: 3, wide: 0.1, lining: "#ffffff", tex: { a: "#5a6a8a", b: "#5a6a8a", style: "folk", trim: "#ffffff", trim2: "#a8d0f0" } }], ["tails", { open: 0.3, hem: 0.28, flare: 0.13, lining: "#ffffff", tex: { a: "#5a6a8a", b: "#4c5a78", style: "folk", trim: "#ffffff", trim2: "#a8d0f0" } }], ["mantle", { open: 0.2, drop: 0.2, wide: 0.12, lining: "#ffffff", tex: { a: "#eef4ff", b: "#d0dcf0", style: "ragged" } }], ["belt", { col: "#3a2a20" }]] });
A("g_furm", "hands", 24, 3, "\u0420\u0443\u043A\u0430\u0432\u0438\u0446\u044B \u043F\u043E\u0433\u043E\u043D\u0449\u0438\u043A\u0430", "\u0411\u0435\u043B\u044B\u0439 \u043C\u0435\u0445, \u043A\u0440\u0435\u043F\u043A\u0430\u044F \u043A\u043E\u0436\u0430, \u043D\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u043E\u0431\u043C\u043E\u0440\u043E\u0436\u0435\u043D\u0438\u044F.", { dmg: 0.08, hp: 0.05 }, { g: [["gloves", { col: "#6a4a34", plate: "#e8f0ff", cuff: 1, trim: "#ffffff" }]] });
A("f_ice", "feet", 24, 3, "\u0421\u0430\u043F\u043E\u0433\u0438 \u043B\u0435\u0434\u043E\u0445\u043E\u0434\u0430", "\u0428\u0438\u043F\u044B \u043D\u0430 \u043F\u043E\u0434\u043E\u0448\u0432\u0435. \u041D\u0430 \u043F\u0430\u0440\u043A\u0435\u0442 \u043D\u0435 \u043F\u0443\u0441\u043A\u0430\u044E\u0442.", { spd: 0.08, def: 12 }, { g: [["boots", { col: "#4a5a7a", h: 0.84, trim: "#ffffff", strap: "#a8d0f0" }], ["shins", { metal: "#b8d8f0" }]] });
A("n_ice", "neck", 27, 3, "\u0410\u043C\u0443\u043B\u0435\u0442 \u0432\u0435\u0447\u043D\u043E\u0439 \u043B\u044C\u0434\u0438\u043D\u043A\u0438", "\u041D\u0435 \u0442\u0430\u0435\u0442, \u043D\u043E \u0433\u0440\u0443\u0434\u044C \u0445\u043E\u043B\u043E\u0434\u0438\u0442.", { mag: 0.09, crit: 0.05 }, { g: [["amulet", { gem: "#9ae8ff" }]] });
A("h_turb", "head", 31, 3, "\u041A\u0430\u043F\u044E\u0448\u043E\u043D \u043F\u0435\u0441\u043A\u043E\u0432", "\u041F\u0435\u0441\u043E\u043A \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0441\u043D\u0430\u0440\u0443\u0436\u0438.", { crit: 0.06, spd: 0.04 }, { hw: [["hood", { col: "#b8482a" }], ["mask", { st: 2, col: "#7a2a1a" }]] });
A("b_dune", "body", 32, 3, "\u041E\u0434\u0435\u0436\u0434\u044B \u0420\u044B\u0436\u0435\u0433\u043E \u0412\u0435\u0442\u0440\u0430", "\u0428\u0451\u043B\u043A, \u043F\u043E\u0434 \u0448\u0451\u043B\u043A\u043E\u043C \u0447\u0435\u0448\u0443\u044F \u0441\u043A\u043E\u0440\u043F\u0438\u043E\u043D\u0430.", { def: 28, dmg: 0.06, spd: 0.04 }, { g: [["jacket", { open: 0.36, slv: 2, wide: 0.08, lining: "#ffd890", tex: { a: "#b8482a", b: "#b8482a", style: "edge", trim: "#ffd070" } }], ["tails", { open: 0.55, hem: 0.2, flare: 0.16, lining: "#ffd890", tex: { a: "#b8482a", b: "#8a2c1a", style: "hero", trim: "#ffd070", gem: "#4ae0ff", n: 8 } }], ["sash", { col: "#ffd070" }], ["pauldron", { sides: [-1], metal: "#c89a3c", trim: "#ffe8a0", gem: "#4ae0ff", plates: 3 }]] });
A("b_gold", "body", 38, 4, "\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u043B\u0430\u0442\u044B \u0441\u0442\u0440\u0430\u0436\u0438", "\u041D\u043E\u0441\u0438\u043B\u0438 \u0442\u0435, \u043A\u0442\u043E \u043E\u0445\u0440\u0430\u043D\u044F\u043B \u0446\u0430\u0440\u044F. \u041D\u0435 \u0443\u0431\u0435\u0440\u0435\u0433\u043B\u0438.", { def: 62, hp: 0.12, spd: -0.02 }, { g: plate("#e8b83a", "#fff0b0", "#4ae0ff", "#5a3a1a") }, { heavy: 1 });
A("n_scar", "neck", 36, 4, "\u0421\u043A\u0430\u0440\u0430\u0431\u0435\u0439 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430", "\u041B\u0430\u043F\u043A\u0438 \u0448\u0435\u0432\u0435\u043B\u044F\u0442\u0441\u044F, \u0435\u0441\u043B\u0438 \u0434\u043E\u043B\u0433\u043E \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C.", { dmg: 0.08, hp: 0.08 }, { g: [["amulet", { gem: "#ffc83a" }]] }, { uniq: 1, c: 0, s: 16e3 });
A("r_sun", "ring", 35, 3, "\u041A\u043E\u043B\u044C\u0446\u043E \u0438\u0437 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0433\u043E \u0437\u043E\u043B\u043E\u0442\u0430", "\u0422\u0451\u043F\u043B\u043E\u0435. \u0417\u0438\u043C\u043E\u0439 \u043D\u0435\u0437\u0430\u043C\u0435\u043D\u0438\u043C\u043E.", { dmg: 0.05, crit: 0.04 }, { g: [["fring", { col: "#ffc83a" }]] });
A("h_band", "head", 1, 0, "\u041F\u043E\u0432\u044F\u0437\u043A\u0430 \u0431\u043E\u0439\u0446\u0430", "\u0427\u0442\u043E\u0431\u044B \u043F\u043E\u0442 \u043D\u0435 \u0437\u0430\u043B\u0438\u0432\u0430\u043B \u0433\u043B\u0430\u0437\u0430.", { crit: 0.02 }, { hw: [["band", { col: "#a8242e" }]] });
A("h_cap", "head", 3, 0, "\u0414\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u043A\u0435\u043F\u043A\u0430", "\u0421\u043E\u043B\u043D\u0446\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430.", { def: 2 }, { hw: [["cap", { col: "#5a4a38" }]] });
A("h_straw", "head", 4, 0, "\u0421\u043E\u043B\u043E\u043C\u0435\u043D\u043D\u0430\u044F \u0448\u043B\u044F\u043F\u0430", "\u041F\u0430\u0445\u043D\u0435\u0442 \u043F\u043E\u043B\u0435\u043C \u0438 \u043B\u0435\u043D\u044C\u044E.", { stam: 12 }, { hw: [["straw", { band: "#a8323a" }]] });
A("h_helm", "head", 9, 1, "\u0428\u043B\u0435\u043C \u0441\u0442\u0440\u0430\u0436\u043D\u0438\u043A\u0430", "\u0427\u0443\u0442\u044C \u0433\u0443\u0434\u0438\u0442, \u0435\u0441\u043B\u0438 \u043F\u043E \u043D\u0435\u043C\u0443 \u043F\u043E\u0441\u0442\u0443\u0447\u0430\u0442\u044C.", { def: 9 }, { hw: [["helm", {}]] }, { heavy: 1 });
A("h_wiz", "head", 9, 1, "\u0428\u043B\u044F\u043F\u0430 \u0443\u0447\u0435\u043D\u0438\u043A\u0430", "\u041E\u0441\u0442\u0440\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u2014 \u0432\u0432\u0435\u0440\u0445. \u0417\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u0435.", { mp: 0.08 }, { hw: [["wizard", { col: "#2a3a7a", band: "#c8a040", gem: "#7ab8ff" }]] });
A("h_feather", "head", 12, 1, "\u0428\u043B\u044F\u043F\u0430 \u0441 \u043F\u0435\u0440\u043E\u043C", "\u041F\u0435\u0440\u043E \u043E\u0442 \u043F\u0442\u0438\u0446\u044B, \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043D\u0435 \u0436\u0430\u043B\u043A\u043E.", { cha: 5, crit: 0.02 }, { hw: [["feather", { col: "#3a5a3a", fcol: "#ffffff" }]] });
A("h_tiara", "head", 15, 2, "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0439 \u043E\u0431\u0440\u0443\u0447", "\u0414\u0435\u0440\u0436\u0438\u0442 \u043C\u044B\u0441\u043B\u0438 \u0432 \u043F\u043E\u0440\u044F\u0434\u043A\u0435.", { hp: 0.06, mp: 0.06 }, { hw: [["crownTiara", { gem: "#6ad0ff" }]] });
A("h_hood", "head", 16, 2, "\u041A\u0430\u043F\u044E\u0448\u043E\u043D \u0440\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A\u0430", "\u041B\u0438\u0446\u0430 \u043D\u0435 \u0432\u0438\u0434\u043D\u043E. \u041D\u0430\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u2014 \u0432\u0438\u0434\u043D\u043E.", { crit: 0.05, spd: 0.02 }, { hw: [["hood", { col: "#2a2630" }]] });
A("h_wiz2", "head", 21, 3, "\u0428\u043B\u044F\u043F\u0430 \u0447\u0435\u0440\u043D\u043E\u043A\u043D\u0438\u0436\u043D\u0438\u0446\u044B", "\u041E\u0441\u0442\u0430\u043B\u0430\u0441\u044C \u043E\u0442 \u0421\u0430\u0439\u0440\u044B. \u041E\u043D\u0430 \u043D\u0435 \u0437\u0430\u043C\u0435\u0442\u0438\u0442.", { mp: 0.14, mag: 0.08 }, { hw: [["wizard", { col: "#2a1a3a", band: "#a83a6a", gem: "#ff6ab0" }]] });
A("h_crown", "head", 26, 4, "\u0412\u0435\u043D\u0435\u0446 \u0431\u0430\u0448\u043D\u0438", "\u0414\u043B\u044F \u0442\u0435\u0445, \u043A\u043E\u043C\u0443 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0432\u0435\u0440\u0445\u0443.", { dmg: 0.06, hp: 0.08, crit: 0.04 }, { hw: [["crownTiara", { gem: "#ffb84a" }]] }, { uniq: 1, c: 0, s: 12e3 });
A("g_wrap", "hands", 1, 0, "\u041E\u0431\u043C\u043E\u0442\u043A\u0438", "\u0411\u0438\u043D\u0442, \u043D\u0430\u043C\u043E\u0442\u0430\u043D\u043D\u044B\u0439 \u0441 \u0443\u043C\u043E\u043C.", { dmg: 0.02 }, { g: [["bracer", { col: "#d8d0c0", trim: "#b8b0a0" }]] });
A("g_leather", "hands", 6, 1, "\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438 \u0431\u043E\u0439\u0446\u0430", "\u041F\u043E \u043A\u043E\u0441\u0442\u044F\u0448\u043A\u0430\u043C \u2014 \u0436\u0435\u043B\u0435\u0437\u043E.", { dmg: 0.05 }, { g: [["gloves", { col: "#5a3420", plate: "#b8c0cc", cuff: 0.5 }]] });
A("g_steel", "hands", 13, 2, "\u041B\u0430\u0442\u043D\u044B\u0435 \u043F\u0435\u0440\u0447\u0430\u0442\u043A\u0438", "\u0427\u0430\u0439 \u043F\u0438\u0442\u044C \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u043E.", { dmg: 0.07, def: 5 }, { g: [["gloves", { col: "#26262e", plate: "#dfe6f2", cuff: 0.9, trim: "#ffb84a" }]] });
A("g_mage", "hands", 14, 2, "\u041F\u0435\u0440\u0447\u0430\u0442\u043A\u0438 \u043F\u043B\u0435\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430", "\u041F\u0430\u043B\u044C\u0446\u044B \u0441\u0430\u043C\u0438 \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0437\u043D\u0430\u043A\u0438.", { mag: 0.08, mp: 0.05 }, { g: [["gloves", { col: "#2a2150", plate: "#c8a0ff", cuff: 0.6, trim: "#d9b25a" }]] });
A("g_claw", "hands", 23, 3, "\u0420\u0443\u043A\u0430\u0432\u0438\u0446\u044B \u043E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442\u0430", "\u041D\u0435 \u0447\u0435\u0448\u0438\u0442\u0435\u0441\u044C \u0432 \u043D\u0438\u0445.", { dmg: 0.1, crit: 0.05 }, { g: [["gloves", { col: "#2a2430", plate: "#b8a8e8", cuff: 0.9, spikes: 1, trim: "#8a5aff" }]] });
A("f_boots", "feet", 2, 0, "\u0414\u043E\u0440\u043E\u0436\u043D\u044B\u0435 \u0441\u0430\u043F\u043E\u0433\u0438", "\u041F\u0440\u043E\u0448\u043B\u0438 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u0432\u044B.", { spd: 0.03 }, { g: [["boots", { col: "#6a4428", h: 0.66, trim: "#d8b070", strap: "#3a2414" }]] });
A("f_light", "feet", 8, 1, "\u041B\u0451\u0433\u043A\u0438\u0435 \u0441\u0430\u043F\u043E\u0433\u0438", "\u0412 \u043D\u0438\u0445 \u0433\u043E\u043D\u0435\u0446 \u0431\u0443\u0440\u0433\u043E\u043C\u0438\u0441\u0442\u0440\u0430 \u0431\u0435\u0433\u0430\u043B. \u041E\u0442 \u0436\u0435\u043D\u044B.", { spd: 0.06 }, { g: [["boots", { col: "#8a5a30", h: 0.74, trim: "#f0e0b0", strap: "#4a2c16" }], ["ankleWings", {}]] });
A("f_iron", "feet", 13, 1, "\u041A\u043E\u0432\u0430\u043D\u044B\u0435 \u0441\u0430\u043F\u043E\u0433\u0438", "\u041F\u043E\u0434\u043E\u0448\u0432\u0430 \u0432 \u043F\u0430\u043B\u0435\u0446 \u0442\u043E\u043B\u0449\u0438\u043D\u043E\u0439.", { def: 8 }, { g: [["boots", { col: "#3a3f4c", h: 0.8, trim: "#dfe6f2", strap: "#8a93a6" }], ["shins", { metal: "#aeb8c8" }]] }, { heavy: 1 });
A("f_rune", "feet", 20, 3, "\u0421\u0430\u043F\u043E\u0433\u0438 \u0441\u0442\u0440\u0430\u043D\u043D\u0438\u043A\u0430", "\u041F\u043E\u043C\u043D\u044F\u0442 \u0432\u0441\u0435 \u0434\u043E\u0440\u043E\u0433\u0438 \u0410\u0440\u043A\u0430\u043D\u0443\u043C\u0430.", { spd: 0.09, stam: 20 }, { g: [["boots", { col: "#2a3a5a", h: 0.8, trim: "#bfe6ff", strap: "#5ad0ff" }], ["ankleWings", {}]] });
A("c_travel", "back", 3, 0, "\u0414\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u043F\u043B\u0430\u0449", "\u0414\u0435\u0441\u044F\u0442\u044C \u043A\u0430\u0440\u043C\u0430\u043D\u043E\u0432. \u0414\u0435\u0432\u044F\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u0445.", { def: 2, stam: 10 }, { g: [["cape", { w: 1.05, hem: 0.2, off: 0.055, flare: 0.3, stiff: 0.85, lining: "#3a3f4a", tex: { a: "#6a6e78", b: "#565a66", style: "stitch" } }]] });
A("c_red", "back", 10, 1, "\u0410\u043B\u044B\u0439 \u043F\u043B\u0430\u0449", "\u0412\u0440\u0430\u0433\u0430\u043C \u0432\u0438\u0434\u043D\u043E, \u043E\u0442\u043A\u0443\u0434\u0430 \u043F\u0440\u0438\u0434\u0451\u0442 \u0443\u0434\u0430\u0440. \u041D\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442.", { crit: 0.04 }, { g: [["cape", { w: 1.2, hem: 0.1, off: 0.055, flare: 0.31, stiff: 0.85, lining: "#3a0f18", tex: { a: "#9a1f2e", b: "#c83a40", style: "hero", trim: "#ffd070" } }]] });
A("c_star", "back", 18, 2, "\u041F\u043B\u0430\u0449 \u0437\u0432\u0435\u0437\u0434\u043E\u0447\u0451\u0442\u0430", "\u0421\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u044F \u043D\u0430 \u043F\u043E\u0434\u043A\u043B\u0430\u0434\u043A\u0435 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F.", { mp: 0.1, mag: 0.05 }, { g: [["cape", { w: 1.2, hem: 0.1, off: 0.055, flare: 0.3, stiff: 0.85, lining: "#c8d8ff", tex: { a: "#141a3a", b: "#2a3a7a", style: "noble", trim: "#e8d08a", gem: "#bfe6ff", n: 6, stars: 1 } }]] });
A("c_wolf", "back", 16, 2, "\u041F\u043B\u0430\u0449 \u0438\u0437 \u0442\u0435\u043D\u0435\u0432\u043E\u0433\u043E \u0432\u043E\u043B\u043A\u0430", "\u041D\u043E\u0447\u044C\u044E \u043F\u043E\u0447\u0442\u0438 \u043D\u0435 \u0432\u0438\u0434\u0435\u043D. \u0414\u043D\u0451\u043C \u2014 \u043F\u043E\u0447\u0442\u0438 \u043A\u0440\u0430\u0441\u0438\u0432.", { spd: 0.04, crit: 0.03 }, { g: [["cape", { w: 1.15, hem: 0.22, off: 0.055, flare: 0.28, stiff: 0.8, lining: "#1a1a24", tex: { a: "#2a2a3a", b: "#3a3a52", style: "ragged" } }]] });
A("c_demon", "back", 29, 4, "\u041F\u043B\u0430\u0449 \u0438\u0437 \u043F\u0435\u043F\u043B\u0430", "\u041E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F, \u043D\u043E \u043D\u0435 \u043A\u043E\u043D\u0447\u0430\u0435\u0442\u0441\u044F.", { dmg: 0.07, leech: 0.03 }, { g: [["cape", { w: 1.3, hem: 0.04, off: 0.055, flare: 0.34, stiff: 0.8, lining: "#ff5a1a", tex: { a: "#1a1014", b: "#3a1a1a", style: "ragged", trim: "#ff7a3a" } }]] }, { uniq: 1, c: 0, s: 15e3 });
A("n_scarf", "neck", 1, 0, "\u0428\u0430\u0440\u0444 \u0441\u0442\u0440\u0430\u043D\u043D\u0438\u043A\u0430", "\u041A\u043E\u043D\u0446\u044B \u043A\u0440\u0430\u0441\u0438\u0432\u043E \u043B\u0435\u0442\u044F\u0442 \u043D\u0430 \u0431\u0435\u0433\u0443.", { stam: 10 }, { g: [["scarf", { col: "#d8542e", len: 0.5, two: 1 }]] });
A("n_amber", "neck", 11, 2, "\u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0439 \u0430\u043C\u0443\u043B\u0435\u0442", "\u0412\u043D\u0443\u0442\u0440\u0438 \u0441\u043F\u0438\u0442 \u043A\u043E\u043C\u0430\u0440. \u0418\u043B\u0438 \u0443\u0436\u0435 \u043D\u0435 \u0441\u043F\u0438\u0442.", { dmg: 0.05 }, { g: [["amulet", { gem: "#ffb020" }]] });
A("n_moon", "neck", 19, 2, "\u041B\u0443\u043D\u043D\u044B\u0439 \u0430\u043C\u0443\u043B\u0435\u0442", "\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u0434\u0430\u0436\u0435 \u043B\u0435\u0442\u043E\u043C.", { mag: 0.07, mp: 0.08 }, { g: [["amulet", { gem: "#b8c8ff" }]] });
A("n_heart", "neck", 24, 3, "\u0421\u0435\u0440\u0434\u0446\u0435 \u0441\u0442\u0430\u0438", "\u0421\u0442\u0443\u0447\u0438\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0432\u0430\u0448\u0438\u043C.", { hp: 0.1, leech: 0.03 }, { g: [["amulet", { gem: "#8a5aff" }]] });
A("w_belt", "waist", 2, 0, "\u041F\u043E\u044F\u0441 \u0441 \u0441\u0443\u043C\u043A\u0430\u043C\u0438", "\u041C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u0435\u0449\u0451 \u043E\u0434\u043D\u043E\u0439 \u0432\u0435\u0440\u0451\u0432\u043A\u0438.", { hp: 0.02 }, { g: [["belt", { col: "#4a2f20", pouches: [[1.1, 1], [-0.8, 0.9]] }]] });
A("w_flask", "waist", 9, 1, "\u041F\u043E\u044F\u0441 \u0441 \u0444\u043B\u044F\u0436\u043A\u0430\u043C\u0438", "\u0417\u0435\u043B\u044C\u044F \u043B\u0435\u0447\u0430\u0442 \u043D\u0430 \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", { heal: 0.25 }, { g: [["belt", { col: "#4a2c1a", metal: "#e8c060", gem: "#ff5a6a", pouches: [[1.25, 1.1], [-1.25, 1.1]], vial: -0.75 }]] });
A("w_champ", "waist", 20, 3, "\u0427\u0435\u043C\u043F\u0438\u043E\u043D\u0441\u043A\u0438\u0439 \u043F\u043E\u044F\u0441", "\u0410\u0440\u0435\u043D\u0430 \u0421\u0443\u0434\u044C\u0431\u044B \u043F\u043E\u043C\u043D\u0438\u0442 \u0441\u0432\u043E\u0438\u0445.", { dmg: 0.05, hp: 0.06 }, { g: [["belt", { col: "#2a1a10", metal: "#ffd070", gem: "#5ad0ff" }]] });
A("r_copper", "ring", 3, 0, "\u041C\u0435\u0434\u043D\u043E\u0435 \u043A\u043E\u043B\u0435\u0447\u043A\u043E", "\u041F\u0430\u043B\u0435\u0446 \u0447\u0443\u0442\u044C \u0437\u0435\u043B\u0435\u043D\u0435\u0435\u0442. \u042D\u0442\u043E \u043A \u0443\u0434\u0430\u0447\u0435.", { luck: 3 }, { g: [["fring", { col: "#c87a3a" }]] });
A("r_silver", "ring", 10, 1, "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E", "\u041E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442\u0430\u043C \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C.", { crit: 0.03, luck: 3 }, { g: [["fring", { col: "#c8d4e8" }]] });
A("r_fate", "ring", 18, 2, "\u041A\u043E\u043B\u044C\u0446\u043E \u0421\u0443\u0434\u044C\u0431\u044B", "\u041F\u0440\u0438\u0437 \u0437\u0430 \u0434\u0443\u044D\u043B\u044C \u043D\u0430 \u0410\u0440\u0435\u043D\u0435.", { dmg: 0.05, crit: 0.03 }, { g: [["fring", { col: "#ffd070", gem: "#5ad0ff" }]] });
A("r_demon", "ring", 27, 4, "\u041F\u0435\u0447\u0430\u0442\u044C \u0434\u0435\u043C\u043E\u043D\u0430", "\u041D\u0435 \u0447\u0438\u0442\u0430\u0439\u0442\u0435, \u0447\u0442\u043E \u043D\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435.", { dmg: 0.08, leech: 0.04 }, { g: [["fring", { col: "#2a1418", gem: "#ff3a1a" }]] }, { uniq: 1, c: 0, s: 14e3 });
var M = (id, n, c, d, o = {}) => {
  ITEMS[id] = Object.assign({ n, c, d, r: 0, mat: 1, stack: 1 }, o);
};
var use = (id, n, c, d, e, o = {}) => {
  ITEMS[id] = Object.assign({ n, c, d, use: e, r: 0, stack: 1 }, o);
};
use("p_hp1", "\u041C\u0430\u043B\u043E\u0435 \u0437\u0435\u043B\u044C\u0435 \u043B\u0435\u0447\u0435\u043D\u0438\u044F", 12, "\u041B\u0435\u0447\u0438\u0442 30% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", { hp: 0.3 });
use("p_hp2", "\u0417\u0435\u043B\u044C\u0435 \u043B\u0435\u0447\u0435\u043D\u0438\u044F", 45, "\u041B\u0435\u0447\u0438\u0442 60% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", { hp: 0.6 }, { lv: 8, r: 1 });
use("p_hp3", "\u042D\u043B\u0438\u043A\u0441\u0438\u0440 \u0436\u0438\u0437\u043D\u0438", 160, "\u041B\u0435\u0447\u0438\u0442 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E.", { hp: 1 }, { lv: 18, r: 2 });
use("c_tea", "\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u0447\u0430\u0439", 40, "\u0414\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442 \u0432\u0430\u043C \u043D\u0435 \u0441\u0442\u0440\u0430\u0448\u043D\u0430 \u0441\u0442\u0443\u0436\u0430.", { clim: 600 }, { lv: 18 });
use("c_flask", "\u0424\u043B\u044F\u0433\u0430 \u0432\u043E\u0434\u044B", 40, "\u0414\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442 \u0432\u0430\u043C \u043D\u0435 \u0441\u0442\u0440\u0430\u0448\u0435\u043D \u0437\u043D\u043E\u0439.", { clim: 600 }, { lv: 26 });
use("p_mp1", "\u0417\u0435\u043B\u044C\u0435 \u043C\u0430\u043D\u044B", 18, "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u043C\u0430\u043D\u044B.", { mp: 0.5 });
use("p_str", "\u041D\u0430\u0441\u0442\u043E\u0439 \u044F\u0440\u043E\u0441\u0442\u0438", 60, "+15% \u0443\u0440\u043E\u043D\u0430 \u043D\u0430 5 \u043C\u0438\u043D\u0443\u0442.", { buff: "dmg", v: 0.15, t: 300 }, { r: 1 });
use("p_def", "\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u0436\u0430", 60, "\u221215% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0430\u043C \u043D\u0430 5 \u043C\u0438\u043D\u0443\u0442.", { buff: "def", v: 0.15, t: 300 }, { r: 1 });
use("p_spd", "\u041D\u0430\u0441\u0442\u043E\u0439 \u0432\u0435\u0442\u0440\u0430", 50, "+12% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u043D\u0430 5 \u043C\u0438\u043D\u0443\u0442.", { buff: "spd", v: 0.12, t: 300 }, { r: 1 });
use("p_xp", "\u0421\u0432\u0438\u0442\u043E\u043A \u043F\u0440\u043E\u0437\u0440\u0435\u043D\u0438\u044F", 260, "+30% \u043E\u043F\u044B\u0442\u0430 \u043D\u0430 20 \u043C\u0438\u043D\u0443\u0442.", { buff: "xp", v: 0.3, t: 1200 }, { r: 2 });
use("p_home", "\u041A\u0430\u043C\u0435\u043D\u044C \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430", 20, "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430 \u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u044B\u043D\u043E\u043A.", { home: 1 });
use("food_carrot", "\u041C\u043E\u0440\u043A\u043E\u0432\u043D\u044B\u0439 \u043F\u0438\u0440\u043E\u0433", 9, "\u0415\u0441\u0442 \u0434\u0430\u0436\u0435 \u0431\u0443\u0440\u0433\u043E\u043C\u0438\u0441\u0442\u0440. +10% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u043D\u0430 10 \u043C\u0438\u043D\u0443\u0442.", { buff: "hp", v: 0.1, t: 600 });
use("food_soup", "\u041F\u043E\u0445\u043B\u0451\u0431\u043A\u0430 \u041C\u0430\u0440\u0442\u044B", 22, "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u043D\u0430 10 \u043C\u0438\u043D\u0443\u0442.", { buff: "regen", v: 8e-3, t: 600 });
M("m_fur", "\u041C\u044F\u0433\u043A\u0438\u0439 \u043C\u0435\u0445", 4, "\u041A\u0440\u043E\u043B\u0438\u0447\u0438\u0439. \u0422\u0451\u043F\u043B\u044B\u0439.");
M("m_fang", "\u0412\u043E\u043B\u0447\u0438\u0439 \u043A\u043B\u044B\u043A", 9, "\u0422\u0440\u043E\u0444\u0435\u0439 \u0438 \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430.");
M("m_stone", "\u041E\u0441\u043A\u043E\u043B\u043E\u043A \u0433\u043E\u043B\u0435\u043C\u0430", 11, "\u0422\u044F\u0436\u0435\u043B\u0435\u0435, \u0447\u0435\u043C \u043A\u0430\u0436\u0435\u0442\u0441\u044F.");
M("m_core", "\u042F\u0434\u0440\u043E \u0433\u043E\u043B\u0435\u043C\u0430", 60, "\u0427\u0443\u0442\u044C \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0438\u0437\u043D\u0443\u0442\u0440\u0438.", { r: 1 });
M("m_root", "\u041A\u043E\u0440\u0435\u043D\u044C \u043C\u0430\u043D\u0434\u0440\u0430\u0433\u043E\u0440\u044B", 14, "\u041D\u0435 \u043A\u0440\u0438\u0447\u0438\u0442. \u0423\u0436\u0435.");
M("m_ear", "\u0423\u0445\u043E \u0433\u043E\u0431\u043B\u0438\u043D\u0430", 12, "\u0413\u0438\u043B\u044C\u0434\u0438\u044F \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u043D\u0430 \u0432\u0435\u0441.");
M("m_shadow", "\u0422\u0435\u043D\u0435\u0432\u0430\u044F \u0448\u043A\u0443\u0440\u0430", 26, "\u0421\u043A\u043E\u043B\u044C\u0437\u0438\u0442 \u0438\u0437 \u0440\u0443\u043A, \u043A\u0430\u043A \u0434\u044B\u043C.", { r: 1 });
M("m_goo", "\u041A\u043E\u043C\u043E\u043A \u0441\u043B\u0438\u0437\u0438", 5, "\u041B\u0438\u043F\u043D\u0435\u0442 \u043A\u043E \u0432\u0441\u0435\u043C\u0443.");
M("m_wing", "\u041F\u0435\u0440\u0435\u043F\u043E\u043D\u0447\u0430\u0442\u043E\u0435 \u043A\u0440\u044B\u043B\u043E", 8, "\u041B\u0435\u0442\u0443\u0447\u0430\u044F \u043C\u044B\u0448\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043B\u0435\u0442\u0443\u0447\u0430\u044F.");
M("m_silk", "\u041F\u0430\u0443\u0447\u0438\u0439 \u0448\u0451\u043B\u043A", 18, "\u041F\u0440\u043E\u0447\u043D\u0435\u0435 \u0432\u0435\u0440\u0451\u0432\u043A\u0438.", { r: 1 });
M("m_ash", "\u0414\u0443\u0445-\u043F\u0435\u043F\u0435\u043B", 22, "\u041E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043E\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A\u043E\u0432.", { r: 1 });
M("m_bark", "\u0416\u0438\u0432\u0430\u044F \u043A\u043E\u0440\u0430", 24, "\u0422\u0451\u043F\u043B\u0430\u044F \u043D\u0430 \u043E\u0449\u0443\u043F\u044C.", { r: 1 });
M("q_heart", "\u041A\u0430\u043C\u0435\u043D\u043D\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435", 60, "\u0412\u044B\u0440\u0435\u0437\u0430\u043D\u043E \u0438\u0437 \u0447\u0435\u0440\u0432\u044F. \u0415\u0449\u0451 \u0442\u0451\u043F\u043B\u043E\u0435. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0432\u044F\u0442\u0438\u043B\u0438\u0449\u0435 \u0432 \u041A\u0440\u0430\u0441\u043D\u044B\u0445 \u043F\u0435\u0441\u043A\u0430\u0445.", { r: 2 });
M("c_fur", "\u041C\u0435\u0445\u043E\u0432\u043E\u0439 \u043F\u043B\u0430\u0449 \u043F\u043E\u0433\u043E\u043D\u0449\u0438\u043A\u0430", 700, "\u041B\u0435\u0436\u0438\u0442 \u0432 \u0441\u0443\u043C\u043A\u0435 \u2014 \u0441\u0442\u0443\u0436\u0430 \u0431\u0435\u0440\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435.", { r: 1 });
M("c_veil", "\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043B\u0430\u0442\u043E\u043A", 700, "\u041B\u0435\u0436\u0438\u0442 \u0432 \u0441\u0443\u043C\u043A\u0435 \u2014 \u0437\u043D\u043E\u0439 \u0431\u0435\u0440\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435.", { r: 1 });
M("m_tag", "\u0416\u0435\u0442\u043E\u043D \u0440\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A\u0430", 20, "\u0421\u0442\u0440\u0430\u0436\u0430 \u043F\u043B\u0430\u0442\u0438\u0442 \u0437\u0430 \u043A\u0430\u0436\u0434\u044B\u0439.");
M("m_wfang", "\u041A\u043B\u044B\u043A \u043E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442\u0430", 48, "\u0414\u043B\u0438\u043D\u043E\u0439 \u0441 \u043F\u0430\u043B\u0435\u0446.", { r: 2 });
M("m_curse", "\u0421\u0433\u0443\u0441\u0442\u043E\u043A \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u044C\u044F", 70, "\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0432 \u043C\u0435\u0448\u043E\u0447\u043A\u0435.", { r: 2 });
M("m_horn", "\u0420\u043E\u0433 \u0431\u0435\u0441\u0430", 55, "\u0413\u043E\u0440\u044F\u0447\u0438\u0439.", { r: 2 });
M("m_ember", "\u0423\u0433\u043E\u043B\u044C \u0434\u0435\u043C\u043E\u043D\u0430", 130, "\u041D\u0435 \u0433\u0430\u0441\u043D\u0435\u0442.", { r: 3 });
M("m_fate", "\u041D\u0438\u0442\u044C \u0441\u0443\u0434\u044C\u0431\u044B", 200, "\u0422\u043E\u043D\u043A\u0430\u044F, \u0441\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F, \u0436\u0438\u0432\u0430\u044F.", { r: 3 });
M("m_carrot", "\u041C\u043E\u0440\u043A\u043E\u0432\u044C", 2, "\u0421 \u043F\u043E\u043B\u044F \u0411\u0440\u0430\u043C\u0430.");
M("h_grass", "\u041B\u0443\u0433\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0432\u0430", 3, "\u041E\u0441\u043D\u043E\u0432\u0430 \u043F\u043E\u0447\u0442\u0438 \u043B\u044E\u0431\u043E\u0433\u043E \u0437\u0435\u043B\u044C\u044F.", { herb: 1 });
M("h_mint", "\u0413\u043E\u0440\u043D\u0430\u044F \u043C\u044F\u0442\u0430", 7, "\u041E\u0441\u0432\u0435\u0436\u0430\u0435\u0442 \u0438 \u043B\u0435\u0447\u0438\u0442.", { herb: 1 });
M("h_moon", "\u041B\u0443\u043D\u043D\u0438\u043A", 20, "\u0426\u0432\u0435\u0442\u0451\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0443 \u0432\u043E\u0434\u044B.", { herb: 1, r: 1 });
M("h_blood", "\u041A\u0440\u043E\u0432\u043E\u0446\u0432\u0435\u0442", 34, "\u0420\u0430\u0441\u0442\u0451\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0434\u0440\u0430\u043B\u0438\u0441\u044C.", { herb: 1, r: 1 });
M("m_shell", "\u0412\u0438\u0442\u0430\u044F \u0440\u0430\u043A\u0443\u0448\u043A\u0430", 6, "\u041C\u043E\u0440\u0435 \u0432 \u043D\u0435\u0439 \u0441\u043B\u044B\u0448\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443.", { herb: 1 });
M("m_claw", "\u041A\u043B\u0435\u0448\u043D\u044F", 13, "\u0429\u0451\u043B\u043A\u0430\u0435\u0442, \u0435\u0441\u043B\u0438 \u043D\u0430\u0436\u0430\u0442\u044C \u043D\u0430 \u0436\u0438\u043B\u043A\u0443.");
M("m_jelly", "\u0416\u0433\u0443\u0447\u0430\u044F \u0431\u0430\u0445\u0440\u043E\u043C\u0430", 17, "\u0411\u0440\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u043F\u0435\u0440\u0447\u0430\u0442\u043A\u0430\u0445.", { r: 1 });
M("m_doub", "\u0427\u0443\u0436\u0430\u044F \u043C\u043E\u043D\u0435\u0442\u0430", 24, "\u0422\u0430\u043A\u043E\u0439 \u0447\u0435\u043A\u0430\u043D\u043A\u0438 \u043D\u0435\u0442 \u043D\u0438 \u0432 \u043E\u0434\u043D\u043E\u043C \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u0442\u0432\u0435.", { r: 1 });
M("m_ice", "\u0412\u0435\u0447\u043D\u0430\u044F \u043B\u044C\u0434\u0438\u043D\u043A\u0430", 40, "\u041D\u0435 \u0442\u0430\u0435\u0442 \u0434\u0430\u0436\u0435 \u0432 \u043A\u0443\u043B\u0430\u043A\u0435.", { r: 1 });
M("m_yfur", "\u0411\u0435\u043B\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C", 46, "\u041E\u0434\u043D\u043E\u0439 \u043F\u0440\u044F\u0434\u0438 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043D\u0430 \u0440\u0443\u043A\u0430\u0432\u0438\u0446\u0443.", { r: 1 });
M("m_sting", "\u0416\u0430\u043B\u043E", 58, "\u041A\u043E\u043D\u0447\u0438\u043A \u043E\u0431\u043B\u043E\u043C\u0430\u043D. \u041D\u0430 \u0432\u0441\u044F\u043A\u0438\u0439 \u0441\u043B\u0443\u0447\u0430\u0439.", { r: 2 });
M("m_wrap", "\u0414\u0440\u0435\u0432\u043D\u0438\u0439 \u0431\u0438\u043D\u0442", 62, "\u041F\u0438\u0441\u044C\u043C\u0435\u043D\u0430 \u043D\u0430 \u043D\u0451\u043C \u0435\u0449\u0451 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0447\u0435\u0441\u0442\u044C.", { r: 2 });
M("m_cloth", "\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043B\u043E\u0441\u043A\u0443\u0442", 52, "\u0417\u043D\u0430\u043A \u0420\u044B\u0436\u0435\u0433\u043E \u0412\u0435\u0442\u0440\u0430.", { r: 1 });
M("h_ice", "\u0421\u043D\u0435\u0436\u043D\u043E\u0446\u0432\u0435\u0442", 44, "\u0420\u0430\u0441\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u043C\u043E\u0440\u043E\u0437\u0435.", { herb: 1, r: 1 });
M("h_sun", "\u0421\u043E\u043B\u043D\u0446\u0435\u043B\u0438\u0441\u0442", 66, "\u0412\u0435\u0441\u044C \u0434\u0435\u043D\u044C \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0441\u043E\u043B\u043D\u0446\u0435\u043C.", { herb: 1, r: 2 });
M("o_sun", "\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0435 \u0437\u043E\u043B\u043E\u0442\u043E", 96, "\u0422\u0451\u043F\u043B\u043E\u0435 \u0434\u0430\u0436\u0435 \u043D\u043E\u0447\u044C\u044E.", { ore: 1, r: 2 });
M("o_copper", "\u041C\u0435\u0434\u043D\u0430\u044F \u0440\u0443\u0434\u0430", 5, "\u0420\u044B\u0436\u0430\u044F \u0438 \u0437\u0432\u043E\u043D\u043A\u0430\u044F.", { ore: 1 });
M("o_iron", "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0440\u0443\u0434\u0430", 10, "\u041A\u0443\u0437\u043D\u0435\u0446 \u0432\u043E\u0437\u044C\u043C\u0451\u0442 \u0432\u0441\u044E.", { ore: 1 });
M("o_silver", "\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0440\u0443\u0434\u0430", 28, "\u0420\u0435\u0434\u043A\u0430\u044F \u0436\u0438\u043B\u0430.", { ore: 1, r: 1 });
M("o_rune", "\u0420\u0443\u043D\u043D\u044B\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B", 60, "\u0413\u0443\u0434\u0438\u0442 \u0432 \u043B\u0430\u0434\u043E\u043D\u0438.", { ore: 1, r: 2 });
var Cz = (id, sl, n, c, d, look) => {
  ITEMS[id] = { n, slot: sl, cos: 1, lv: 1, r: 1, c, d, look };
};
Cz("x_cat", "cos", "\u041A\u043E\u0448\u0430\u0447\u044C\u0438 \u0443\u0448\u0438", 1500, "\u041F\u043E\u0447\u0442\u0438 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0435. \u041F\u043E\u0447\u0442\u0438 \u0448\u0435\u0432\u0435\u043B\u044F\u0442\u0441\u044F.", { hw: [["ears", { kind: "cat" }]] });
Cz("x_fox", "cos", "\u041B\u0438\u0441\u044C\u0438 \u0443\u0448\u0438", 1500, "\u0420\u044B\u0436\u0438\u0435, \u0441 \u0431\u0435\u043B\u044B\u043C\u0438 \u043A\u043E\u043D\u0447\u0438\u043A\u0430\u043C\u0438.", { hw: [["ears", { kind: "fox", col: "#e07a2a" }]] });
Cz("x_wolf", "cos", "\u0412\u043E\u043B\u0447\u044C\u0438 \u0443\u0448\u0438", 1800, "\u0421\u0435\u0440\u044B\u0435 \u0438 \u0433\u043E\u0440\u0434\u044B\u0435.", { hw: [["ears", { kind: "wolf", col: "#6a7080" }]] });
Cz("x_bunny", "cos", "\u041A\u0440\u043E\u043B\u0438\u0447\u044C\u0438 \u0443\u0448\u0438", 1600, "\u041A\u0440\u043E\u043B\u0438\u043A\u0438 \u0441 \u043F\u043E\u043B\u044F \u0441\u043C\u043E\u0442\u0440\u044F\u0442 \u0441 \u043F\u043E\u0434\u043E\u0437\u0440\u0435\u043D\u0438\u0435\u043C.", { hw: [["ears", { kind: "bunny", col: "#f4f0ea" }]] });
Cz("x_horns", "cos", "\u0420\u043E\u0436\u043A\u0438 \u0431\u0435\u0441\u0430", 2600, "\u041D\u0435 \u0436\u043C\u0443\u0442.", { hw: [["horns", { col: "#3a2028" }]] });
Cz("x_halo", "cos", "\u041D\u0438\u043C\u0431", 6e3, "\u0421\u0432\u0435\u0442\u0438\u0442, \u043D\u043E \u043D\u0435 \u043E\u0441\u0432\u0435\u0449\u0430\u0435\u0442 \u043F\u043E\u0441\u0442\u0443\u043F\u043A\u0438.", { hw: [["halo", {}]] });
Cz("x_wings", "cos", "\u041A\u0440\u044B\u043B\u044C\u044F \u0430\u043D\u0433\u0435\u043B\u0430", 12e3, "\u041B\u0435\u0442\u0430\u0442\u044C \u043D\u0435 \u043F\u043E\u043C\u043E\u0433\u0443\u0442. \u041D\u043E \u043A\u0430\u043A \u0441\u0442\u043E\u044F\u0442!", { g: [["wings", { col: "#f4f6ff" }]] });
Cz("x_dwings", "cos", "\u041A\u0440\u044B\u043B\u044C\u044F \u0431\u0435\u0441\u0430", 12e3, "\u0421\u043A\u0440\u0438\u043F\u044F\u0442 \u043D\u0430 \u043C\u043E\u0440\u043E\u0437\u0435.", { g: [["wings", { col: "#3a1a24", bat: 1 }]] });
Cz("x_patch", "cos", "\u041F\u043E\u0432\u044F\u0437\u043A\u0430 \u043D\u0430 \u0433\u043B\u0430\u0437", 700, "\u0413\u043B\u0430\u0437 \u0446\u0435\u043B. \u0422\u0430\u043A \u043F\u0440\u043E\u0441\u0442\u043E \u0437\u0430\u0433\u0430\u0434\u043E\u0447\u043D\u0435\u0435.", { hw: [["eyepatch", {}]] });
Cz("x_glass", "cos", "\u041E\u0447\u043A\u0438 \u0432 \u0442\u043E\u043D\u043A\u043E\u0439 \u043E\u043F\u0440\u0430\u0432\u0435", 600, "\u041F\u043B\u044E\u0441 \u0434\u0435\u0441\u044F\u0442\u044C \u043A \u0443\u043C\u043D\u043E\u043C\u0443 \u0432\u0438\u0434\u0443.", { hw: [["glasses", {}]] });
Cz("x_flow", "cos", "\u0426\u0432\u0435\u0442\u043E\u0447\u043D\u044B\u0439 \u0432\u0435\u043D\u043E\u043A", 500, "\u041E\u0442 \u0446\u0432\u0435\u0442\u043E\u0447\u043D\u0438\u0446\u044B \u041C\u0438\u0440\u044B.", { hw: [["flowers", {}]] });
Cz("x_rib", "cos", "\u041B\u0435\u043D\u0442\u0430", 400, "\u0428\u0451\u043B\u043A\u043E\u0432\u0430\u044F.", { hw: [["ribbon", { col: "#e84a6a" }]] });
Cz("x_tail", "cos", "\u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442", 2200, "\u0412\u0438\u043B\u044F\u0435\u0442 \u0441\u0430\u043C.", { g: [["tail", { col: "#e07a2a", tip: "#ffffff" }]] });
var upCost = (it, l) => ({ c: Math.round((30 + it.lv * 14) * (1 + l) ** 1.5), ore: it.lv < 8 ? "o_copper" : it.lv < 16 ? "o_iron" : it.lv < 24 ? "o_silver" : "o_rune", n: 1 + Math.floor(l / 2) });
var upK = (l) => 1 + l * 0.07;
var upChance = (l) => [1, 1, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3][l] ?? 0;
var RECIPES = [
  { id: "p_hp1", n: 2, need: { h_grass: 3 }, lv: 1, by: "alch" },
  { id: "p_hp2", n: 1, need: { h_mint: 3, m_goo: 1 }, lv: 6, by: "alch" },
  { id: "p_hp3", n: 1, need: { h_blood: 3, h_moon: 2 }, lv: 16, by: "alch" },
  { id: "p_mp1", n: 2, need: { h_mint: 2, h_grass: 1 }, lv: 4, by: "alch" },
  { id: "p_str", n: 1, need: { h_blood: 2, m_fang: 1 }, lv: 10, by: "alch" },
  { id: "p_def", n: 1, need: { m_stone: 2, h_mint: 2 }, lv: 8, by: "alch" },
  { id: "p_spd", n: 1, need: { m_wing: 2, h_mint: 1 }, lv: 7, by: "alch" },
  { id: "p_xp", n: 1, need: { h_moon: 3, m_ash: 1 }, lv: 14, by: "alch" },
  { id: "food_carrot", n: 2, need: { m_carrot: 4 }, lv: 1, by: "cook" },
  { id: "food_soup", n: 2, need: { m_root: 1, h_grass: 2 }, lv: 5, by: "cook" },
  { id: "p_hp2", k: "sh", n: 2, need: { m_shell: 6, h_mint: 2 }, lv: 10, by: "alch" },
  { id: "p_def", k: "cl", n: 2, need: { m_claw: 3, m_shell: 3 }, lv: 12, by: "alch" },
  { id: "p_hp3", k: "ic", n: 2, need: { h_ice: 3, h_moon: 1 }, lv: 20, by: "alch" },
  { id: "p_str", k: "st", n: 2, need: { m_sting: 1, h_blood: 1 }, lv: 28, by: "alch" },
  { id: "p_xp", k: "su", n: 2, need: { h_sun: 4, m_wrap: 1 }, lv: 30, by: "alch" },
  { id: "g_leather", n: 1, need: { m_fur: 8, m_fang: 3 }, lv: 6, by: "tail" },
  { id: "b_shadow", n: 1, need: { m_shadow: 8, m_silk: 3 }, lv: 14, by: "tail" },
  { id: "c_wolf", n: 1, need: { m_shadow: 6, m_fang: 6 }, lv: 14, by: "tail" },
  { id: "b_iron", n: 1, need: { o_iron: 10, m_core: 1 }, lv: 8, by: "smith" },
  { id: "f_iron", n: 1, need: { o_iron: 8, m_stone: 4 }, lv: 12, by: "smith" },
  { id: "b_steel", n: 1, need: { o_iron: 14, o_silver: 6, m_core: 2 }, lv: 14, by: "smith" },
  { id: "b_rune", n: 1, need: { o_rune: 8, o_silver: 10, m_curse: 2 }, lv: 22, by: "smith" },
  { id: "r_silver", n: 1, need: { o_silver: 4 }, lv: 9, by: "smith" },
  { id: "r_pearl", n: 1, need: { m_shell: 14, m_doub: 5 }, lv: 12, by: "smith" },
  { id: "n_ice", n: 1, need: { m_ice: 16, o_silver: 8 }, lv: 27, by: "smith" },
  { id: "r_sun", n: 1, need: { o_sun: 10 }, lv: 35, by: "smith" },
  { id: "b_gold", n: 1, need: { o_sun: 24, m_core: 6, m_wrap: 10 }, lv: 38, by: "smith" },
  { id: "b_sea", n: 1, need: { m_doub: 14, m_silk: 6 }, lv: 15, by: "tail" },
  { id: "b_furc", n: 1, need: { m_yfur: 14, m_fur: 12 }, lv: 25, by: "tail" },
  { id: "g_furm", n: 1, need: { m_yfur: 8, m_fang: 8 }, lv: 24, by: "tail" },
  { id: "h_turb", n: 1, need: { m_cloth: 10, m_silk: 4 }, lv: 31, by: "tail" },
  { id: "b_dune", n: 1, need: { m_cloth: 18, m_sting: 6 }, lv: 32, by: "tail" },
  { id: "n_moon", n: 1, need: { o_silver: 5, h_moon: 4, m_ash: 3 }, lv: 18, by: "smith" }
];
var mobHP = (l) => 46 + l * 26 + l * l * 2.1;
var mobDMG = (l) => 7 + l * 3.4;
var mobXP = (l) => 9 + l * 4.6;
var mobCoin = (l) => 1 + l * 0.8;
var near = (w = 0.5, k = 1, a2 = "atk", cd = 1.6, r = 1.9, arc = 1.5) => ["arc", r, arc, w, k, a2, cd];
var circ = (r, w, k, a2, cd) => ["circle", r, 0, w, k, a2, cd];
var spot = (r, w, k, a2, cd, n = 1) => ["spot", r, n, w, k, a2, cd];
var line = (L2, w0, w, k, a2, cd, o) => ["line", L2, w0, w, k, a2, cd, o];
var cone = (L2, arc, w, k, a2, cd) => ["cone", L2, arc, w, k, a2, cd];
var shot = (L2, w, k, a2, cd, p) => ["shot", L2, 0.4, w, k, a2, cd, p];
var summ = (id, n, cd) => ["summon", 0, n, 0.9, 0, "roar", cd, id];
var heal = (k, cd) => ["heal", 0, 0, 1.4, k, "cast", cd];
var ring = (r, w, k, a2, cd) => ["ring", r, 2.2, w, k, a2, cd];
var MOBS = {
  rabbit: { n: "\u041A\u0440\u043E\u043B\u0438\u043A-\u0437\u0430\u0434\u0438\u0440\u0430", v: "rabbit", hp: 0.5, dmg: 0.6, sp: 4.2, agg: 0, rad: 0.3, h: 0.7, xp: 0.7, atk: [near(0.45, 1, "atk", 1.5, 1.4)], drop: [["m_fur", 0.55], ["m_carrot", 0.3]] },
  slime: { n: "\u0421\u043B\u0438\u0437\u0435\u043D\u044C", v: "slime", col: "#6ad88a", hp: 0.7, dmg: 0.7, sp: 2.4, agg: 5, rad: 0.45, h: 0.8, atk: [near(0.55, 1, "atk", 1.8, 1.5)], drop: [["m_goo", 0.6], ["h_grass", 0.2]] },
  bslime: { n: "\u041A\u0438\u0441\u043B\u043E\u0442\u043D\u044B\u0439 \u0441\u043B\u0438\u0437\u0435\u043D\u044C", v: "slime", col: "#d8c83a", hp: 1, dmg: 0.9, sp: 2.6, agg: 7, rad: 0.6, h: 1, sc: 1.4, atk: [near(0.5, 1, "atk", 1.8, 1.7), spot(1.6, 0.9, 1.1, "cast", 6)], drop: [["m_goo", 0.8], ["h_mint", 0.25]] },
  bat: { n: "\u041F\u0435\u0449\u0435\u0440\u043D\u0430\u044F \u043C\u044B\u0448\u044C", v: "bat", hp: 0.55, dmg: 0.8, sp: 5.2, agg: 8, rad: 0.3, h: 1.6, fly: 1.2, atk: [near(0.35, 1, "atk", 1.3, 1.5)], drop: [["m_wing", 0.55]] },
  wolf: { n: "\u0421\u0435\u0440\u044B\u0439 \u0432\u043E\u043B\u043A", v: "wolf", hp: 0.9, dmg: 1, sp: 5.4, agg: 9, rad: 0.5, h: 1, atk: [near(0.4, 1, "atk", 1.5, 1.9), line(5, 1.1, 0.7, 1.4, "leap", 6, { dash: 1 })], drop: [["m_fang", 0.5], ["m_fur", 0.3]] },
  swolf: { n: "\u0422\u0435\u043D\u0435\u0432\u043E\u0439 \u0432\u043E\u043B\u043A", v: "wolf", wk: "shadow", hp: 1.05, dmg: 1.15, sp: 6, agg: 11, rad: 0.5, h: 1.05, atk: [near(0.36, 1, "atk", 1.3, 1.9), line(6.5, 1.1, 0.6, 1.5, "leap", 5, { dash: 1 })], drop: [["m_shadow", 0.45], ["m_fang", 0.35], ["c_wolf", 0.012]] },
  golem: { n: "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u043E\u043B\u0435\u043C", v: "golem", hp: 1.7, dmg: 1.35, sp: 2.2, agg: 8, rad: 0.7, h: 2, def: 12, atk: [near(0.8, 1, "atk", 2.4, 2.3, 2), circ(2.8, 1, 1.4, "slam", 7)], drop: [["m_stone", 0.6], ["o_copper", 0.4], ["o_iron", 0.3], ["m_core", 0.06]] },
  egolem: { n: "\u0420\u0443\u0434\u043D\u044B\u0439 \u0432\u0435\u043B\u0438\u043A\u0430\u043D", v: "elite", hp: 3.4, dmg: 1.6, sp: 2.3, agg: 10, rad: 0.9, h: 2.6, def: 20, elite: 1, xp: 3, atk: [near(0.8, 1, "atk", 2.2, 2.7, 2), circ(3.6, 1, 1.5, "slam", 6), line(9, 1.6, 1.1, 1.6, "slam", 9)], drop: [["m_core", 0.6], ["o_iron", 0.9], ["o_silver", 0.5], ["b_iron", 0.05]] },
  mandr: { n: "\u041C\u0430\u043D\u0434\u0440\u0430\u0433\u043E\u0440\u0430", v: "mandrake", hp: 0.85, dmg: 0.9, sp: 3.4, agg: 6, rad: 0.4, h: 1, atk: [near(0.45, 1, "atk", 1.6, 1.6), shot(9, 0.7, 1, "spit", 4, "spit")], drop: [["m_root", 0.55], ["h_grass", 0.3], ["h_mint", 0.15]] },
  emandr: { n: "\u0421\u0442\u0430\u0440\u0448\u0430\u044F \u043C\u0430\u043D\u0434\u0440\u0430\u0433\u043E\u0440\u0430", v: "mandrake", elder: 1, hp: 2.6, dmg: 1.3, sp: 3, agg: 8, rad: 0.62, h: 1.9, elite: 1, xp: 2.6, atk: [near(0.6, 1, "atk", 2, 2.2), circ(3.4, 1, 1.2, "scream", 7), shot(10, 0.7, 1, "spit", 3, "spit")], drop: [["m_root", 1], ["h_moon", 0.4], ["h_mint", 0.6]] },
  spider: { n: "\u041B\u0435\u0441\u043D\u043E\u0439 \u043F\u0430\u0443\u043A", v: "spider", hp: 0.95, dmg: 1, sp: 4.6, agg: 8, rad: 0.55, h: 0.9, atk: [near(0.4, 1, "atk", 1.5, 1.8), shot(9, 0.6, 0.9, "spit", 5, "web")], drop: [["m_silk", 0.4], ["m_goo", 0.2]] },
  wisp: { n: "\u041D\u0435\u0443\u043F\u043E\u043A\u043E\u0435\u043D\u043D\u044B\u0439 \u0434\u0443\u0445", v: "wisp", col: "#8ad0ff", hp: 0.8, dmg: 1.05, sp: 3.6, agg: 9, rad: 0.4, h: 1.7, fly: 0.5, atk: [near(0.5, 1, "atk", 1.7, 1.7), shot(11, 0.8, 1.1, "cast", 3.6, "soul")], drop: [["m_ash", 0.5], ["h_blood", 0.2]] },
  treant: { n: "\u0414\u0440\u0435\u0432\u0435\u043D\u044C", v: "treant", hp: 2, dmg: 1.4, sp: 2, agg: 7, rad: 0.8, h: 2.8, def: 10, atk: [near(0.8, 1, "atk", 2.3, 2.6, 1.9), spot(1.7, 1, 1.2, "cast", 6, 2)], drop: [["m_bark", 0.6], ["h_moon", 0.25], ["h_mint", 0.4]] },
  goblin: { n: "\u0413\u043E\u0431\u043B\u0438\u043D", v: "vrm", id: "goblin", cl: "gb", hp: 0.85, dmg: 1, sp: 4.6, agg: 10, rad: 0.35, h: 1.15, atk: [near(0.42, 1, "gbChop", 1.4, 1.7), near(0.5, 1.2, "gbChop", 3, 1.8, 2)], drop: [["m_ear", 0.55], ["o_iron", 0.1]] },
  goblinA: { n: "\u0413\u043E\u0431\u043B\u0438\u043D-\u043B\u0443\u0447\u043D\u0438\u043A", v: "vrm", id: "goblin2", cl: "gb", hp: 0.7, dmg: 1, sp: 4.2, agg: 12, rad: 0.35, h: 1.15, far: 8, atk: [shot(13, 0.7, 1.1, "batToss", 2.4, "arrow")], drop: [["m_ear", 0.55], ["h_mint", 0.1]] },
  goblinB: { n: "\u0413\u043E\u0431\u043B\u0438\u043D-\u0433\u0440\u043E\u043C\u0438\u043B\u0430", v: "vrm", id: "goblin3", cl: "gb", sc: 1.25, hp: 1.7, dmg: 1.35, sp: 3.8, agg: 10, rad: 0.45, h: 1.5, atk: [near(0.6, 1, "gbChop", 1.8, 2, 2), circ(2.6, 0.9, 1.4, "gbLeap", 6)], drop: [["m_ear", 0.8], ["o_iron", 0.3], ["g_leather", 0.02]] },
  bandit: { n: "\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A", v: "vrm", id: "bandit", hum: 1, wp: ["sword", "hip"], hp: 1, dmg: 1.05, sp: 4.6, agg: 11, rad: 0.38, h: 1.75, atk: [near(0.42, 1, "slash1", 1.5, 2.1), near(0.5, 1.25, "stab", 3.4, 2.6, 0.9)], drop: [["m_tag", 0.6], ["p_hp1", 0.1]] },
  banditA: { n: "\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A \u0441 \u043A\u0438\u043D\u0436\u0430\u043B\u0430\u043C\u0438", v: "vrm", id: "bandit2", hum: 1, hp: 0.85, dmg: 1.1, sp: 5.4, agg: 11, rad: 0.38, h: 1.75, atk: [near(0.32, 1, "stab", 1.1, 1.9), line(6, 1.1, 0.5, 1.4, "dashPunch", 5, { dash: 1 })], drop: [["m_tag", 0.6], ["h_hood", 0.012]] },
  banditB: { n: "\u0410\u0442\u0430\u043C\u0430\u043D", v: "vrm", id: "bandit3", hum: 1, sc: 1.08, hp: 2.4, dmg: 1.4, sp: 4.4, agg: 12, rad: 0.42, h: 1.85, elite: 1, xp: 2.4, atk: [near(0.5, 1, "slash2", 1.6, 2.4, 2), circ(3, 0.9, 1.4, "hammer", 6), line(7, 1.3, 0.6, 1.5, "dashPunch", 7, { dash: 1 })], drop: [["m_tag", 1], ["p_hp2", 0.4], ["r_silver", 0.05]] },
  imp: { n: "\u0411\u0435\u0441", v: "imp", hp: 0.9, dmg: 1.15, sp: 5, agg: 11, rad: 0.4, h: 1.2, fly: 0.4, atk: [near(0.4, 1, "atk", 1.4, 1.7), shot(12, 0.6, 1.1, "cast", 3, "fire")], drop: [["m_horn", 0.4], ["m_ember", 0.02]] },
  werem: { n: "\u041E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442", v: "vrm", id: "werem", were: 1, cl: "gb", hp: 1.45, dmg: 1.25, sp: 5.6, agg: 12, rad: 0.45, h: 1.9, atk: [near(0.4, 1, "slash1", 1.3, 2.1), line(7, 1.2, 0.55, 1.5, "dashPunch", 5, { dash: 1 })], drop: [["m_wfang", 0.45], ["h_blood", 0.3]] },
  werew: { n: "\u041E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442\u043A\u0430", v: "vrm", id: "werew", were: 1, cl: "gb", hp: 1.25, dmg: 1.3, sp: 6, agg: 12, rad: 0.42, h: 1.8, atk: [near(0.36, 1, "slash2", 1.2, 2.1), near(0.6, 1.5, "kick", 4, 2.3, 2.2)], drop: [["m_wfang", 0.45], ["m_curse", 0.08]] },
  knight: { n: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0439 \u043B\u0430\u0442\u043D\u0438\u043A", v: "vrm", id: "n_knight", hum: 1, wp: ["great", "hand"], hp: 1.9, dmg: 1.4, sp: 3.8, agg: 10, rad: 0.45, h: 1.9, def: 25, atk: [near(0.6, 1, "gsw1", 1.9, 2.9, 2.2), circ(3.2, 1, 1.5, "gsw3", 7)], drop: [["m_curse", 0.4], ["o_silver", 0.4], ["b_rune", 8e-3]] },
  cult: { n: "\u0421\u043B\u0443\u0436\u0438\u0442\u0435\u043B\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", v: "vrm", id: "n_cult", hum: 1, hp: 1.1, dmg: 1.3, sp: 4, agg: 13, far: 8, rad: 0.38, h: 1.75, atk: [shot(14, 0.8, 1.1, "stfC", 2.2, "fire"), spot(2, 1.1, 1.4, "castUp", 7, 2), heal(0.12, 14)], drop: [["m_horn", 0.5], ["m_ember", 0.05], ["p_mp1", 0.2]] },
  mimic: { n: "\u041C\u0438\u043C\u0438\u043A", v: "mimic", hp: 2.8, dmg: 1.7, sp: 4, agg: 3, rad: 0.55, h: 1, elite: 1, xp: 3, atk: [near(0.4, 1, "atk", 1.4, 2), line(5, 1.2, 0.5, 1.6, "atk", 5, { dash: 1 })], drop: [["p_hp2", 0.8], ["p_xp", 0.4], ["m_core", 0.3], ["o_silver", 0.6], ["r_copper", 0.2]] },
  statue: { n: "\u041C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0441\u0442\u0440\u0430\u0436", v: "golem", tint: "#e8ecff", hp: 1.6, dmg: 1.4, sp: 2.8, agg: 10, rad: 0.7, h: 2, def: 20, atk: [near(0.7, 1, "atk", 2, 2.3, 2), circ(3, 0.9, 1.5, "slam", 6)], drop: [["o_silver", 0.4], ["m_fate", 0.02]] },
  // ---- боссы
  b_golem: { n: "\u0412\u0435\u043B\u0438\u043A\u0430\u043D \u0438\u0437 \u0440\u0443\u0434\u043D\u0438\u043A\u0430", v: "elite", sc: 1.5, boss: 1, hp: 7.5, dmg: 1.6, sp: 2.4, agg: 16, rad: 1.3, h: 3.8, def: 12, atk: [near(0.8, 1, "atk", 2, 3.4, 2.2), circ(5, 1.2, 1.7, "slam", 8), line(14, 2, 1.1, 1.6, "slam", 9), spot(1.8, 1.1, 1.3, "slam", 10, 4), summ("golem", 2, 24)], drop: [["u_golem", 0.22], ["m_core", 1], ["o_iron", 1], ["b_iron", 0.3]] },
  b_graz: { n: "\u0413\u0440\u0430\u0437\u2019\u0417\u0430\u0437, \u043D\u0435\u043A\u0440\u043E\u043C\u0430\u043D\u0442", v: "vrm", id: "necro", nc: 1, boss: 1, hp: 9, dmg: 1.6, sp: 3, agg: 18, far: 7, rad: 0.5, h: 1.9, fly: 0.35, atk: [shot(14, 0.6, 1, "ncBolt", 1.6, "soul"), spot(2, 1.1, 1.4, "ncWave", 7, 3), ring(6, 1.2, 1.5, "ncWave", 11), summ("mandr", 3, 20), heal(0.05, 26)], drop: [["u_reap", 0.2], ["u_graz", 0.22], ["h_wiz", 0.3], ["b_robe", 0.3], ["m_ash", 1]] },
  b_urfeya: { n: "\u0423\u0440\u0444\u0435\u044F, \u0431\u043E\u043B\u043E\u0442\u043D\u0430\u044F \u0440\u0443\u0441\u0430\u043B\u043A\u0430", v: "mermaid", boss: 1, hp: 9, dmg: 1.6, sp: 4.4, agg: 18, rad: 0.6, h: 1.4, atk: [near(0.45, 1, "atk", 1.5, 2.2), line(9, 1.6, 0.8, 1.6, "leap", 6, { dash: 1 }), cone(8, 0.9, 1, 1.4, "scream", 9), spot(1.8, 1, 1.2, "cast", 7, 3)], drop: [["u_petal", 0.18], ["u_urfeya", 0.2], ["h_moon", 1], ["n_amber", 0.2]] },
  b_krok: { n: "\u041A\u0440\u043E\u043A", v: "krok", boss: 1, hp: 10.5, dmg: 1.8, sp: 4, agg: 18, rad: 0.7, h: 2.1, def: 14, atk: [near(0.5, 1, "atk", 1.6, 2.6), circ(3.8, 0.9, 1.5, "spin", 6), line(10, 1.6, 0.8, 1.7, "charge", 8, { dash: 1 }), cone(6, 1.2, 1, 1.5, "bite", 9)], drop: [["u_horde", 0.18], ["u_krok", 0.2], ["g_leather", 0.3], ["p_hp2", 1]] },
  b_queen: { n: "\u041C\u0430\u043D\u0434\u0440\u0430\u0433\u043E\u0440\u0430-\u043A\u043E\u0440\u043E\u043B\u0435\u0432\u0430", v: "mandrake", elder: 1, sc: 2.1, tint: "#ff9ad0", boss: 1, hp: 12, dmg: 1.8, sp: 2.4, agg: 18, rad: 1.2, h: 3.6, atk: [near(0.6, 1, "atk", 1.8, 3.2, 2), circ(5.5, 1.2, 1.5, "scream", 8), spot(1.7, 1, 1.2, "spit", 6, 5), summ("mandr", 4, 22), heal(0.04, 24)], drop: [["u_thorn", 0.2], ["u_garden", 0.22], ["h_moon", 1], ["m_bark", 1], ["h_feather", 0.2]] },
  b_kutan: { n: "\u0428\u0430\u043C\u0430\u043D \u041A\u0443\u0442\u0430\u043D", v: "vrm", id: "kutan", cl: "gb", wp: ["gstaff", "hand"], boss: 1, hp: 10, dmg: 1.7, sp: 4, agg: 18, far: 6, rad: 0.45, h: 1.5, atk: [shot(15, 0.6, 1.1, "gbCast", 1.8, "fire"), line(15, 1.3, 1.1, 1.8, "gbCast", 7), spot(2.2, 1, 1.4, "gbCast", 8, 4), summ("goblin", 3, 22), heal(0.05, 25)], drop: [["u_sun", 0.18], ["u_kutan", 0.2], ["g_mage", 0.2], ["n_amber", 0.25]] },
  b_vorduk: { n: "\u0412\u043E\u0440\u0434\u0443\u043A, \u0432\u043E\u0436\u0430\u043A \u0442\u0435\u043D\u0435\u0432\u044B\u0445", v: "wolf", wk: "shadow", sc: 1.9, boss: 1, hp: 13, dmg: 1.9, sp: 6.4, agg: 20, rad: 0.9, h: 2, atk: [near(0.38, 1, "atk", 1.2, 2.8), line(11, 1.7, 0.6, 1.7, "leap", 5, { dash: 1 }), circ(6, 1.2, 1.4, "roar", 11), summ("swolf", 3, 22)], drop: [["u_vorduk", 0.2], ["b_shadow", 0.25], ["m_shadow", 1]] },
  b_orb: { n: "\u041E\u0442\u0433\u043E\u043B\u043E\u0441\u043E\u043A \u0421\u0430\u0446\u0443", v: "vrm", id: "satsu", hum: 1, wp: ["sword", "hip"], boss: 1, hp: 15, dmg: 2, sp: 5.2, agg: 20, rad: 0.45, h: 1.8, atk: [near(0.36, 1, "slash1", 1.1, 2.4), near(0.4, 1.2, "slash2", 2.2, 2.4, 2), line(12, 1.4, 0.6, 1.8, "dashPunch", 6, { dash: 1 }), ring(7, 1.2, 1.6, "castUp", 10), spot(2, 1, 1.4, "castUp", 8, 5), summ("wisp", 3, 26)], drop: [["u_satsu", 0.2], ["m_curse", 1], ["r_fate", 0.2]] },
  b_shade: { n: "\u0412\u0430\u0448\u0430 \u0422\u0435\u043D\u044C", v: "shade", boss: 1, hp: 13, dmg: 2, sp: 5.6, agg: 24, rad: 0.45, h: 1.8, atk: [near(0.32, 1, "chain", 1, 2.3), line(10, 1.3, 0.5, 1.7, "dashPunch", 5, { dash: 1 }), circ(4, 0.9, 1.6, "hammer", 8), cone(9, 0.7, 0.9, 1.7, "castUp", 9)], drop: [["u_duel", 0.2], ["u_shade", 0.24], ["m_fate", 0.4], ["b_fate", 0.06]] },
  b_alpha: { n: "\u0410\u043B\u044C\u0444\u0430-\u043E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442", v: "vrm", id: "alpha", were: 1, cl: "gb", boss: 1, hp: 14, dmg: 2.1, sp: 5.6, agg: 20, rad: 0.6, h: 2.3, atk: [near(0.42, 1, "slash1", 1.3, 2.7, 2), line(11, 1.6, 0.7, 1.7, "dashPunch", 6, { dash: 1, fx: "fire" }), cone(9, 0.8, 1, 1.6, "gbHowl", 9), circ(5, 1.1, 1.6, "hammer", 10)], drop: [["g_claw", 0.2], ["m_wfang", 1], ["b_pack", 0.15]] },
  b_cursed: { n: "\u0422\u0435\u043D\u0435\u043F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0439", v: "vrm", id: "cursed", were: 1, cl: "gb", boss: 1, hp: 18, dmg: 2.3, sp: 5.2, agg: 24, rad: 0.7, h: 2.7, atk: [near(0.42, 1, "slash1", 1.3, 3, 2), circ(6, 1.2, 1.7, "hammer", 8), spot(2.2, 1, 1.5, "castUp", 7, 6), ring(9, 1.3, 1.7, "gbHowl", 12), summ("werem", 2, 28)], drop: [["u_pack", 0.2], ["n_heart", 0.25], ["b_pack", 0.25], ["m_curse", 1]] },
  b_demon: { n: "\u041C\u0430\u043B\u2019\u041A\u0445\u043E\u0440, \u0434\u0435\u043C\u043E\u043D \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", v: "vrm", id: "n_demon", demon: 1, wp: ["great", "hand"], boss: 1, hp: 20, dmg: 2.2, sp: 4.8, agg: 26, rad: 0.9, h: 3, def: 25, atk: [near(0.55, 1, "gsw1", 1.6, 3.8, 2.2), circ(6.5, 1.2, 1.7, "gsw3", 8), line(16, 2, 1, 1.9, "castUp", 8, { fx: "fire" }), spot(2.4, 1.1, 1.6, "castUp", 7, 7), ring(10, 1.3, 1.8, "gbHowl", 13), summ("imp", 4, 26)], drop: [["u_twins", 0.18], ["u_demon", 0.2], ["b_demon", 0.16], ["r_demon", 0.18], ["c_demon", 0.18], ["m_ember", 1]] },
  b_akio: { n: "\u0410\u043A\u0438\u043E", v: "vrm", id: "akio", hum: 1, wp: ["bat", "hand"], boss: 1, hp: 7, dmg: 1.7, sp: 6.2, agg: 30, rad: 0.4, h: 1.8, atk: [near(0.3, 1, "batSwing", 1, 2.4, 2), line(12, 1.2, 0.4, 1.6, "dashPunch", 4, { dash: 1 }), circ(3.4, 0.8, 1.4, "batSwing", 7)], drop: [["u_akio", 0.2], ["r_fate", 0.2]] },
  b_chakan: { n: "\u0427\u0430\u043A\u0430\u043D", v: "vrm", id: "chakan", hum: 1, wp: ["pole", "hand"], boss: 1, hp: 8, dmg: 1.7, sp: 4.6, agg: 30, rad: 0.45, h: 1.85, atk: [near(0.4, 1, "stfThrust", 1.4, 3.2, 1), circ(4, 0.9, 1.5, "stfSweep", 6), cone(7, 1, 1, 1.4, "castUp", 9)], drop: [["w_champ", 0.12], ["r_fate", 0.2]] },
  b_enar: { n: "\u042D\u043D\u0430\u0440\u0438\u043E\u043D", v: "vrm", id: "enarion", hum: 1, wp: ["bow", "hand"], boss: 1, hp: 6, dmg: 1.7, sp: 5, agg: 30, far: 9, rad: 0.4, h: 1.8, atk: [shot(20, 0.55, 1.1, "bowS", 1.3, "arrow"), spot(2, 1, 1.4, "castUp", 7, 5), cone(12, 0.6, 0.8, 1.4, "bowS", 6)], drop: [["u_storm", 0.2], ["u_enar", 0.22], ["h_feather", 0.3]] },
  b_kali: { n: "\u041A\u0430\u043B\u0438\u0434\u043E\u0440", v: "vrm", id: "kalidor", hum: 1, boss: 1, hp: 8, dmg: 1.8, sp: 4.6, agg: 30, rad: 0.42, h: 1.8, atk: [shot(14, 0.6, 1.1, "stfC", 1.8, "fire"), line(14, 1.6, 1, 1.7, "castUp", 7, { fx: "fire" }), circ(4.5, 1, 1.5, "castUp", 8)], drop: [["u_moonreap", 0.22], ["g_mage", 0.2], ["r_fate", 0.2]] },
  b_padal: { n: "\u041F\u0430\u0434\u0430\u043B\u044C\u0449\u0438\u043A", v: "vrm", id: "padal", hum: 1, wp: ["great", "hand"], boss: 1, wb: 1, hp: 30, dmg: 2.2, sp: 5, agg: 22, rad: 0.6, h: 2, atk: [near(0.45, 1, "gsw1", 1.4, 3.1, 2.2), line(12, 1.6, 0.6, 1.7, "dashPunch", 6, { dash: 1 }), circ(5.5, 1.1, 1.6, "gsw3", 8), spot(2, 1, 1.4, "castUp", 9, 5)], drop: [["u_padal", 0.15], ["c_red", 0.3], ["p_xp", 1]] },
  b_two: { n: "\u0414\u0432\u0443\u043B\u0438\u043A\u0438\u0439", v: "vrm", id: "dvul", hum: 1, boss: 1, wb: 1, hp: 60, dmg: 2.6, sp: 5.2, agg: 26, rad: 0.6, h: 2, atk: [near(0.4, 1, "slash1", 1.2, 2.8, 2), circ(7, 1.2, 1.7, "hammer", 8), spot(2.2, 1, 1.5, "castUp", 6, 8), ring(10, 1.3, 1.7, "castUp", 11), line(16, 2, 0.9, 1.8, "castUp", 7), summ("wisp", 5, 30)], drop: [["u_void", 0.12], ["u_two", 0.12], ["n_heart", 0.2], ["m_fate", 0.7], ["p_xp", 1]] },
  // ---- Солёный берег
  crab: { n: "\u0411\u0435\u0440\u0435\u0433\u043E\u0432\u043E\u0439 \u043A\u0440\u0430\u0431", v: "crab", col: "#d8583a", hp: 1.1, dmg: 1, sp: 3.8, agg: 6, rad: 0.55, h: 0.8, def: 8, atk: [near(0.5, 1, "atk", 1.6, 1.9), line(4.5, 1.2, 0.6, 1.3, "leap", 6, { dash: 1 })], drop: [["m_claw", 0.5], ["m_shell", 0.3]] },
  ecrab: { n: "\u041A\u0440\u0430\u0431-\u043E\u0442\u0448\u0435\u043B\u044C\u043D\u0438\u043A", v: "crab", col: "#4a62c8", sc: 1.7, hp: 3, dmg: 1.4, sp: 3.4, agg: 8, rad: 0.9, h: 1.4, def: 16, elite: 1, xp: 2.8, atk: [near(0.6, 1.1, "atk", 1.8, 2.5, 2), cone(6.5, 1.1, 0.9, 1.1, "cast", 6)], drop: [["m_claw", 1], ["m_shell", 1], ["m_jelly", 0.4]] },
  jelly: { n: "\u0416\u0433\u0443\u0447\u0430\u044F \u043C\u0435\u0434\u0443\u0437\u0430", v: "jelly", col: "#b48aff", hp: 0.85, dmg: 1, sp: 2.8, agg: 7, rad: 0.45, h: 1.5, fly: 0.6, atk: [near(0.45, 1, "atk", 1.7, 1.8), circ(3, 0.9, 1.2, "cast", 7)], drop: [["m_jelly", 0.45], ["m_goo", 0.3]] },
  pirate: { n: "\u0411\u0435\u0440\u0435\u0433\u043E\u0432\u043E\u0439 \u043F\u0438\u0440\u0430\u0442", v: "vrm", id: "n_pir1", hum: 1, wp: ["saber", "hand"], hp: 1.05, dmg: 1.05, sp: 4.7, agg: 11, rad: 0.38, h: 1.75, atk: [near(0.4, 1, "slash1", 1.5, 2.2), cone(4.5, 1, 0.6, 0.7, "castFwd", 7)], drop: [["m_doub", 0.4], ["m_tag", 0.2], ["p_hp1", 0.1]] },
  pirateA: { n: "\u041F\u0438\u0440\u0430\u0442-\u0441\u0442\u0440\u0435\u043B\u043E\u043A", v: "vrm", id: "n_pir2", hum: 1, wp: ["bow", "hand"], hp: 0.85, dmg: 1.05, sp: 4.3, agg: 13, far: 9, rad: 0.38, h: 1.75, atk: [shot(16, 0.6, 1.15, "bowS", 2.2, "arrow")], drop: [["m_doub", 0.4], ["m_tag", 0.2]] },
  pirateB: { n: "\u0411\u043E\u0446\u043C\u0430\u043D", v: "vrm", id: "n_pir3", hum: 1, sc: 1.12, wp: ["great", "hand"], hp: 2.6, dmg: 1.45, sp: 4.2, agg: 12, rad: 0.45, h: 1.95, elite: 1, xp: 2.6, atk: [near(0.6, 1.1, "gsw1", 1.8, 2.9, 2.2), line(9, 1.2, 0.8, 1.4, "gsw3", 7)], drop: [["m_doub", 1], ["p_hp2", 0.4], ["r_silver", 0.06]] },
  // ---- Белый перевал
  iwolf: { n: "\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0432\u043E\u043B\u043A", v: "wolf", wk: "snow", hp: 1.05, dmg: 1.1, sp: 5.8, agg: 10, rad: 0.5, h: 1.05, atk: [near(0.38, 1, "atk", 1.4, 1.9), cone(5.5, 0.9, 0.8, 1, "roar", 7)], drop: [["m_fang", 0.5], ["m_yfur", 0.15], ["m_ice", 0.1]] },
  fwisp: { n: "\u0421\u0442\u0443\u0436\u0430", v: "wisp", col: "#d8f6ff", hp: 0.85, dmg: 1.1, sp: 3.8, agg: 10, rad: 0.4, h: 1.7, fly: 0.5, far: 6, atk: [shot(13, 0.7, 1.1, "cast", 2.6, "ice"), circ(3.2, 0.9, 1.2, "cast", 8)], drop: [["m_ice", 0.4], ["m_ash", 0.3], ["h_ice", 0.1]] },
  igolem: { n: "\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u043E\u043B\u0435\u043C", v: "golem", tint: "#a8dcff", hp: 1.9, dmg: 1.4, sp: 2.4, agg: 9, rad: 0.7, h: 2, def: 18, atk: [near(0.8, 1, "atk", 2.3, 2.4, 2), line(9, 1.5, 1, 1.5, "slam", 7)], drop: [["m_ice", 0.7], ["o_silver", 0.4], ["m_core", 0.1]] },
  yeti: { n: "\u0419\u0435\u0442\u0438", v: "yeti", col: "#eef4ff", hp: 2, dmg: 1.45, sp: 4.2, agg: 10, rad: 0.7, h: 2.1, atk: [near(0.55, 1, "atk", 1.7, 2.4, 2), circ(3.4, 1, 1.5, "slam", 6)], drop: [["m_yfur", 0.55], ["m_ice", 0.3]] },
  eyeti: { n: "\u0421\u0435\u0434\u043E\u0439 \u0439\u0435\u0442\u0438", v: "yeti", col: "#a8b4cc", sc: 1.4, hp: 3.4, dmg: 1.65, sp: 4.2, agg: 12, rad: 1, h: 2.9, elite: 1, xp: 3, atk: [near(0.55, 1.1, "atk", 1.7, 2.9, 2), shot(15, 0.9, 1.4, "cast", 5, "snow"), cone(7, 1.2, 1, 1.3, "scream", 9)], drop: [["m_yfur", 1], ["m_ice", 1], ["p_hp3", 0.3], ["m_core", 0.4]] },
  // ---- Красные пески
  scorp: { n: "\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0441\u043A\u043E\u0440\u043F\u0438\u043E\u043D", v: "scorp", col: "#b8452a", hp: 1.2, dmg: 1.15, sp: 5, agg: 9, rad: 0.6, h: 0.9, def: 10, atk: [near(0.42, 1, "atk", 1.5, 1.9), line(4.2, 0.9, 0.55, 1.4, "leap", 5)], drop: [["m_sting", 0.35], ["m_claw", 0.4]] },
  escorp: { n: "\u0427\u0451\u0440\u043D\u044B\u0439 \u0441\u043A\u043E\u0440\u043F\u0438\u043E\u043D", v: "scorp", col: "#3a2c4a", sc: 1.7, hp: 3.2, dmg: 1.6, sp: 4.8, agg: 11, rad: 1, h: 1.5, def: 20, elite: 1, xp: 3, atk: [near(0.45, 1.1, "atk", 1.6, 2.5, 2), line(6, 1.3, 0.6, 1.6, "leap", 5), cone(7.5, 1, 0.9, 1.2, "cast", 7)], drop: [["m_sting", 1], ["p_hp3", 0.3], ["o_sun", 0.5]] },
  sgolem: { n: "\u041F\u0435\u0441\u0447\u0430\u043D\u044B\u0439 \u0438\u0441\u0442\u0443\u043A\u0430\u043D", v: "golem", tint: "#ffcf8a", hp: 2, dmg: 1.45, sp: 2.6, agg: 9, rad: 0.7, h: 2, def: 20, atk: [near(0.75, 1, "atk", 2.2, 2.4, 2), circ(4, 1, 1.4, "slam", 7)], drop: [["m_stone", 0.6], ["o_sun", 0.15], ["m_core", 0.15]] },
  nomad: { n: "\u041D\u0430\u043B\u0451\u0442\u0447\u0438\u043A \u0420\u044B\u0436\u0435\u0433\u043E \u0412\u0435\u0442\u0440\u0430", v: "vrm", id: "n_nom1", hum: 1, wp: ["saber", "hand"], hp: 1.2, dmg: 1.2, sp: 5, agg: 12, rad: 0.38, h: 1.75, atk: [near(0.4, 1, "slash2", 1.4, 2.3), line(7, 1.2, 0.55, 1.5, "dashPunch", 6, { dash: 1 })], drop: [["m_cloth", 0.5], ["p_hp2", 0.12], ["o_rune", 0.08]] },
  nomadA: { n: "\u041C\u0435\u0442\u0430\u0442\u0435\u043B\u044C \u043D\u043E\u0436\u0435\u0439", v: "vrm", id: "n_nom2", hum: 1, hp: 1, dmg: 1.2, sp: 5, agg: 13, far: 7, rad: 0.38, h: 1.75, atk: [cone(11, 0.55, 0.6, 1.1, "batToss", 2.6)], drop: [["m_cloth", 0.5], ["p_mp1", 0.2]] },
  nomadB: { n: "\u0420\u044B\u0436\u0438\u0439 \u0412\u0435\u0442\u0435\u0440", v: "vrm", id: "n_nom3", hum: 1, sc: 1.08, wp: ["saber", "hand"], hp: 3, dmg: 1.6, sp: 5.6, agg: 13, rad: 0.42, h: 1.9, elite: 1, xp: 3, atk: [near(0.34, 1, "slash1", 1.1, 2.5, 2), circ(4, 0.9, 1.4, "stfSweep", 6)], drop: [["m_cloth", 1], ["p_hp3", 0.4], ["r_fate", 0.02], ["o_sun", 0.6]] },
  mummy: { n: "\u0421\u043F\u0435\u043B\u0435\u043D\u0430\u0442\u044B\u0439 \u0441\u0442\u0440\u0430\u0436", v: "vrm", id: "n_mum", cl: "gb", hp: 1.6, dmg: 1.3, sp: 3.6, agg: 9, rad: 0.42, h: 1.8, def: 8, atk: [near(0.55, 1, "slash1", 1.7, 2.1), line(8, 0.9, 0.8, 1.1, "castFwd", 6)], drop: [["m_wrap", 0.4], ["m_curse", 0.12], ["o_rune", 0.1]] },
  // ---- хозяева новых земель
  b_crab: { n: "\u041F\u0430\u043D\u0446\u0438\u0440\u043D\u0438\u043A", v: "crab", col: "#b8322a", sc: 3.4, boss: 1, wb: 1, hp: 28, dmg: 2.1, sp: 4, agg: 22, rad: 1.8, h: 2.8, def: 20, atk: [near(0.6, 1, "atk", 1.7, 3.8, 2), circ(5.5, 1.1, 1.6, "slam", 7), cone(9, 1.1, 1, 1.3, "cast", 8), spot(2, 1.1, 1.4, "cast", 9, 5), summ("crab", 3, 24)], drop: [["u_crab", 0.16], ["r_pearl", 0.3], ["m_claw", 1], ["m_doub", 1], ["p_xp", 1]] },
  b_capt: { n: "\u041A\u0430\u043F\u0438\u0442\u0430\u043D \u0413\u043D\u0438\u043B\u043E\u0437\u0443\u0431", v: "vrm", id: "n_capt", hum: 1, wp: ["saber", "hand"], boss: 1, hp: 13, dmg: 1.9, sp: 5, agg: 22, rad: 0.5, h: 1.95, atk: [near(0.38, 1, "slash1", 1.2, 2.6, 1.8), line(11, 1.4, 0.6, 1.6, "dashPunch", 6, { dash: 1 }), spot(2, 1, 1.4, "castUp", 7, 5), summ("pirate", 2, 26)], drop: [["u_capt", 0.22], ["b_sea", 0.3], ["h_tri", 0.3], ["m_doub", 1], ["r_silver", 0.4], ["b_steel", 0.2]] },
  b_yeti: { n: "\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0441\u0442\u0430\u0440\u0435\u0446", v: "yeti", col: "#dfeaff", sc: 2.1, boss: 1, wb: 1, hp: 42, dmg: 2.4, sp: 4.6, agg: 24, rad: 1.5, h: 4.3, def: 14, atk: [near(0.6, 1, "atk", 1.7, 3.7, 2.2), line(13, 2, 0.8, 1.7, "leap", 7, { dash: 1 }), spot(2, 1.1, 1.4, "slam", 8, 6), ring(8, 1.2, 1.6, "scream", 11), summ("iwolf", 3, 26)], drop: [["u_yeti", 0.16], ["b_furc", 0.25], ["g_furm", 0.2], ["m_yfur", 1], ["m_ice", 1], ["p_xp", 1]] },
  b_frost: { n: "\u0425\u043E\u0437\u044F\u0438\u043D \u043B\u0435\u0434\u043D\u0438\u043A\u0430", v: "elite", tint: "#8ed4ff", sc: 1.7, boss: 1, hp: 18, dmg: 2.2, sp: 3.2, agg: 24, rad: 1.4, h: 4.2, def: 22, atk: [near(0.75, 1, "atk", 1.9, 3.6, 2.2), line(15, 2, 1.1, 1.7, "slam", 8), spot(1.9, 1, 1.4, "slam", 8, 6), circ(6, 1.2, 1.7, "slam", 9), summ("igolem", 2, 28)], drop: [["u_frost", 0.22], ["n_ice", 0.25], ["f_ice", 0.25], ["m_ice", 1], ["m_core", 1], ["b_rune", 0.15]] },
  b_scorp: { n: "\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043C\u0430\u0442\u044C", v: "scorp", col: "#c03a22", sc: 3, boss: 1, wb: 1, hp: 56, dmg: 2.6, sp: 5.2, agg: 26, rad: 1.7, h: 2.7, def: 24, atk: [near(0.5, 1, "atk", 1.6, 3.7, 2), line(8.5, 1.7, 0.6, 1.8, "leap", 5), spot(3, 1.2, 1.7, "cast", 9, 3), cone(10, 1, 1, 1.4, "cast", 8), summ("scorp", 3, 26)], drop: [["u_scorp", 0.16], ["h_turb", 0.25], ["b_dune", 0.2], ["m_sting", 1], ["o_sun", 1], ["p_xp", 1]] },
  b_phar: { n: "\u0426\u0430\u0440\u044C \u0431\u0435\u0437 \u0438\u043C\u0435\u043D\u0438", v: "vrm", id: "n_phar", hum: 1, wp: ["pole", "hand"], boss: 1, hp: 24, dmg: 2.5, sp: 4.6, agg: 26, rad: 0.6, h: 2.4, def: 20, atk: [near(0.42, 1, "stfSweep", 1.4, 3.2, 2.2), line(15, 1.8, 1, 1.7, "castFwd", 7), spot(2.2, 1, 1.5, "castUp", 7, 7), ring(10, 1.2, 1.7, "castUp", 11), summ("mummy", 3, 28)], drop: [["n_scar", 0.2], ["b_gold", 0.22], ["u_phar", 0.16], ["u_phar2", 0.16], ["m_wrap", 1], ["o_sun", 1], ["m_fate", 0.5]] },
  // ---- подземелья: рудник гноллов, логово хрустальных пауков, улей, святилище
  gnoll: { n: "\u0413\u043D\u043E\u043B\u043B-\u0440\u0443\u0434\u043E\u043A\u043E\u043F", v: "vrm", id: "werem", were: 1, cl: "gb", hp: 1.05, dmg: 1, sp: 5.2, agg: 11, rad: 0.42, h: 1.8, atk: [near(0.42, 1, "slash1", 1.35, 2.1), line(6, 1.1, 0.55, 1.35, "dashPunch", 5.5, { dash: 1 })], drop: [["m_wfang", 0.3], ["o_iron", 0.3], ["m_fur", 0.3]] },
  gnollA: { n: "\u0413\u043D\u043E\u043B\u043B-\u043C\u0435\u0442\u0430\u0442\u0435\u043B\u044C", v: "vrm", id: "werem", were: 1, cl: "gb", hp: 0.8, dmg: 0.95, sp: 4.6, agg: 14, rad: 0.42, h: 1.8, far: 8, atk: [shot(14, 0.6, 1.1, "castFwd", 2.4, "rock"), near(0.5, 0.9, "slash1", 2, 2)], drop: [["m_wfang", 0.3], ["o_copper", 0.35]] },
  gnollK: { n: "\u041D\u0430\u0434\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A \u0441 \u043A\u043B\u044E\u0447\u043E\u043C", v: "vrm", id: "werew", were: 1, cl: "gb", sc: 1.15, elite: 1, hp: 2.8, dmg: 1.3, sp: 5.4, agg: 13, rad: 0.5, h: 2.1, atk: [near(0.45, 1, "slash1", 1.3, 2.3), circ(3.4, 0.9, 1.4, "slash2", 7), line(8, 1.3, 0.6, 1.5, "dashPunch", 6, { dash: 1 })], drop: [["m_wfang", 1], ["o_silver", 0.5], ["p_hp2", 0.5]] },
  b_gnoll: { n: "\u0420\u0432\u0430\u043D\u043E\u0435 \u0423\u0445\u043E, \u0445\u043E\u0437\u044F\u0438\u043D \u0440\u0443\u0434\u043D\u0438\u043A\u0430", v: "vrm", id: "werew", were: 1, cl: "gb", sc: 1.6, boss: 1, hp: 12, dmg: 1.7, sp: 5.6, agg: 22, rad: 0.75, h: 2.9, def: 8, atk: [near(0.42, 1, "slash1", 1.2, 2.9, 2.1), line(12, 1.7, 0.8, 1.6, "dashPunch", 6, { dash: 1 }), circ(5, 1, 1.6, "slash2", 9), spot(1.7, 0.9, 1.2, "gbHowl", 9, 5), summ("gnoll", 2, 28)], drop: [["g_leather", 0.3], ["b_iron", 0.3], ["o_silver", 1], ["m_wfang", 1], ["f_iron", 0.2]] },
  cspid: { n: "\u0425\u0440\u0443\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u0443\u043A", v: "cspid", glass: 1, hp: 1.15, dmg: 1.35, sp: 5.4, agg: 7, rad: 0.55, h: 0.95, atk: [near(0.34, 1, "atk", 1.4, 1.9), shot(9, 0.55, 0.9, "cast", 5, "web")], drop: [["m_silk", 0.4], ["m_ice", 0.3]] },
  cspidE: { n: "\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u043F\u0440\u044F\u0434\u0438\u043B\u044C\u0449\u0438\u0446\u0430", v: "cspid", glass: 1, col: "#c8a8ff", sc: 1.5, elite: 1, hp: 3.2, dmg: 1.6, sp: 5, agg: 10, rad: 0.8, h: 1.4, def: 8, atk: [near(0.38, 1, "atk", 1.3, 2.4), spot(1.6, 0.9, 1.2, "cast", 6, 4), circ(3.6, 0.9, 1.4, "slam", 8)], drop: [["m_silk", 1], ["m_ice", 0.7], ["b_rune", 0.08]] },
  b_bear: { n: "\u0414\u0432\u0443\u0433\u043B\u0430\u0432\u044B\u0439 \u0441\u0442\u0440\u0430\u0436 \u043B\u044C\u0434\u0430", v: "bear2", sc: 1.35, boss: 1, hp: 11, dmg: 2.1, sp: 4.4, agg: 20, rad: 1.3, h: 2.4, def: 14, atk: [near(0.5, 1, "atk", 1.4, 3.5, 2.4), cone(9, 1.1, 1, 1.5, "scream", 7), line(8, 1.2, 0.6, 1.8, "cast", 6), circ(5, 1.1, 1.7, "slam", 9)], drop: [["f_ice", 0.25], ["g_furm", 0.3], ["m_yfur", 1], ["m_ice", 1], ["m_sting", 1]] },
  b_web: { n: "\u0425\u0440\u0443\u0441\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0442\u043A\u0430\u0447\u0438\u0445\u0430", v: "cspid", col: "#a8c8ff", sc: 3.1, boss: 1, hp: 19, dmg: 2.2, sp: 4.2, agg: 26, rad: 1.6, h: 3, def: 18, atk: [near(0.5, 1, "atk", 1.5, 3.9, 2.3), spot(2, 0.95, 1.3, "cast", 7, 7), line(15, 1.6, 0.9, 1.6, "cast", 6), circ(5.5, 1.1, 1.6, "slam", 9), summ("cspid", 3, 24)], drop: [["u_web", 0.22], ["n_ice", 0.22], ["m_silk", 1], ["m_ice", 1], ["b_rune", 0.18], ["o_rune", 1]] },
  ant: { n: "\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0443\u043B\u044C\u044F", v: "ant", col: "#b88a70", hp: 1.2, dmg: 1.25, sp: 5, agg: 10, rad: 0.55, h: 0.9, def: 6, atk: [near(0.38, 1, "atk", 1.35, 1.9), line(6, 1, 0.5, 1.3, "atk", 6, { dash: 1 })], drop: [["m_shell", 0.3], ["m_claw", 0.2], ["m_goo", 0.2]] },
  antA: { n: "\u041F\u043B\u0435\u0432\u0430\u0442\u0435\u043B\u044C \u0443\u043B\u044C\u044F", v: "ant", col: "#8ab850", hp: 1, dmg: 1.2, sp: 4.2, agg: 14, rad: 0.55, h: 0.9, far: 8, atk: [shot(14, 0.6, 1.1, "cast", 2.6, "spit"), spot(1.5, 0.9, 1.1, "cast", 6, 2)], drop: [["m_goo", 0.5], ["h_blood", 0.2]] },
  antS: { n: "\u0421\u043E\u043B\u0434\u0430\u0442 \u0443\u043B\u044C\u044F", v: "ant", col: "#c8483a", sc: 1.5, elite: 1, hp: 3.1, dmg: 1.55, sp: 4.8, agg: 12, rad: 0.85, h: 1.35, def: 16, atk: [near(0.42, 1, "atk", 1.4, 2.5), circ(3.6, 0.9, 1.5, "slam", 7)], drop: [["m_shell", 1], ["m_claw", 0.7], ["o_sun", 0.3]] },
  egg: { n: "\u041A\u043B\u0430\u0434\u043A\u0430", v: "egg", still: 1, hp: 0.7, dmg: 0.1, sp: 0, agg: 0, rad: 0.5, h: 1, atk: [], drop: [] },
  b_ant: { n: "\u0414\u0432\u0443\u0433\u043B\u0430\u0432\u044B\u0439 \u0441\u0442\u0440\u0430\u0436 \u0443\u043B\u044C\u044F", v: "ant", two: 1, col: "#9a5ac8", sc: 2.5, boss: 1, hp: 10, dmg: 1.7, sp: 4.4, agg: 24, rad: 1.3, h: 2.2, def: 18, atk: [near(0.42, 1, "atk", 1.3, 3.4, 2.2), cone(8, 1, 0.9, 1.5, "cast", 6), spot(1.9, 1, 1.4, "cast", 7, 5), circ(5, 1, 1.7, "slam", 9)], drop: [["u_ant", 0.2], ["m_shell", 1], ["m_claw", 1], ["o_sun", 1]] },
  b_mant: { n: "\u041F\u0430\u043B\u0430\u0447 \u0440\u043E\u044F", v: "mantis", sc: 1.9, boss: 1, hp: 10, dmg: 1.9, sp: 6.6, agg: 24, rad: 0.9, h: 2.6, def: 12, atk: [near(0.34, 1, "atk", 1, 3.2, 1.9), line(14, 1.4, 0.7, 1.7, "leap", 5, { dash: 1 }), circ(4.6, 0.85, 1.6, "atk", 8)], drop: [["m_claw", 1], ["n_scar", 0.15], ["o_sun", 0.6]] },
  b_hive: { n: "\u041C\u0430\u0442\u043A\u0430 \u0440\u043E\u044F", v: "ant", queen: 1, col: "#e0a060", sc: 2.7, boss: 1, hp: 19, dmg: 1.9, sp: 2.4, agg: 28, rad: 1.9, h: 2.6, def: 20, atk: [near(0.55, 1, "atk", 1.7, 4, 2.4), spot(2.1, 1, 1.4, "cast", 6, 8), cone(10, 1.1, 1.1, 1.7, "cast", 8), ring(9, 1.2, 1.6, "slam", 11)], drop: [["u_ant", 0.22], ["b_gold", 0.22], ["u_scorp", 0.1], ["m_shell", 1], ["m_fate", 0.4], ["o_sun", 1]] },
  b_maw: { n: "\u041F\u043E\u0436\u0438\u0440\u0430\u0442\u0435\u043B\u044C \u0438\u0437-\u043F\u043E\u0434 \u0443\u043B\u044C\u044F", v: "worm", col: "#a878c8", sc: 1.5, boss: 1, hp: 40, dmg: 2.9, sp: 3.4, agg: 34, rad: 1.6, h: 6.2, def: 24, atk: [near(0.6, 1, "atk", 1.6, 5.2, 2.6), spot(2.6, 1, 1.5, "cast", 6, 9), line(17, 2.4, 1, 1.8, "atk", 6), ring(11, 1.2, 1.8, "cast", 10), circ(7, 1.3, 1.9, "atk", 12)], drop: [["u_maw", 0.5], ["b_gold", 0.4], ["m_fate", 1], ["p_xp", 1], ["o_sun", 1]] },
  worm: { n: "\u041F\u0435\u0441\u0447\u0430\u043D\u044B\u0439 \u0447\u0435\u0440\u0432\u044C", v: "worm", sc: 0.8, elite: 1, hp: 8, dmg: 2, sp: 4.4, agg: 16, rad: 1, h: 3.4, def: 14, atk: [near(0.55, 1, "atk", 1.6, 3.6, 2.4), spot(2.2, 1.1, 1.5, "cast", 6, 3), circ(5, 1.2, 1.6, "atk", 9)], drop: [["q_heart", 0.5], ["m_fate", 0.15], ["o_sun", 0.6]] }
};
var SPAWNS = [
  ["rabbit", 1, 2, -18, -86, 13, 7],
  ["rabbit", 1, 3, 22, -88, 14, 7],
  ["slime", 2, 3, -52, -88, 10, 5],
  ["slime", 2, 4, 40, -80, 11, 5],
  ["rabbit", 2, 3, 0, -108, 14, 6],
  ["wolf", 3, 5, -36, -112, 12, 5],
  ["slime", 3, 5, -88, -106, 12, 5],
  ["bat", 4, 6, 52, -98, 9, 5],
  ["mandr", 4, 6, -110, -128, 13, 6],
  ["golem", 5, 7, 74, -118, 10, 4],
  ["golem", 6, 8, 96, -104, 12, 4],
  ["wolf", 5, 7, -20, -146, 14, 6],
  ["spider", 6, 8, -128, -166, 13, 5],
  ["bslime", 7, 9, -14, -176, 9, 4],
  ["mandr", 7, 9, 50, -172, 12, 6],
  ["emandr", 9, 9, 66, -190, 6, 1],
  ["egolem", 9, 9, 118, -122, 8, 1],
  ["treant", 8, 10, -118, -226, 13, 5],
  ["swolf", 10, 12, -42, -240, 13, 6],
  ["swolf", 11, 13, -14, -250, 11, 5],
  ["goblin", 11, 13, -86, -256, 9, 5],
  ["goblin", 12, 14, -62, -272, 9, 5],
  ["goblinA", 12, 14, -58, -276, 9, 3],
  ["goblinB", 13, 14, -66, -278, 8, 2],
  ["spider", 12, 14, 64, -240, 13, 5],
  ["bandit", 14, 16, 92, -160, 10, 5],
  ["banditA", 14, 16, 104, -176, 10, 3],
  ["banditB", 16, 16, 98, -168, 6, 1],
  ["wisp", 15, 17, 2, -286, 13, 6],
  ["wisp", 15, 17, -112, -286, 12, 5],
  ["treant", 16, 18, 128, -186, 12, 4],
  ["werem", 19, 21, 128, -262, 13, 4],
  ["werew", 19, 21, 104, -256, 12, 4],
  ["knight", 21, 23, 40, -290, 10, 4],
  ["werem", 22, 24, 84, -298, 12, 5],
  ["werew", 22, 24, 126, -296, 12, 5],
  ["imp", 25, 27, 130, -230, 11, 5],
  ["mimic", 12, 12, -136, -262, 4, 1],
  ["mimic", 20, 20, 140, -302, 4, 1]
];
var NODES = [
  // травы и руда: [что, x, z, радиус, сколько]
  ["h_grass", 0, -90, 34, 9],
  ["h_grass", -70, -120, 30, 8],
  ["h_mint", 90, -130, 26, 6],
  ["h_mint", -110, -190, 26, 6],
  ["h_moon", 24, -170, 20, 5],
  ["h_moon", 60, -210, 14, 4],
  ["h_blood", 2, -286, 22, 5],
  ["h_blood", 110, -270, 24, 4],
  ["o_copper", 66, -100, 18, 6],
  ["o_iron", 100, -112, 18, 6],
  ["o_iron", -120, -240, 20, 4],
  ["o_silver", 120, -140, 16, 4],
  ["o_silver", 60, -286, 18, 3],
  ["o_rune", 128, -290, 16, 3],
  ["m_carrot", 28, 34, 8, 6]
];
var REGIONS = [["\u041D\u0438\u0440\u043C\u0430\u0442", -64, -64, 64, 60, 0], ["\u041A\u0440\u043E\u043B\u0438\u0447\u044C\u0435 \u043F\u043E\u043B\u0435", -60, -126, 48, -66, 1], ["\u0420\u0443\u0434\u043D\u0430\u044F \u0433\u043E\u0440\u0430", 48, -150, 150, -66, 6], ["\u0421\u0442\u0430\u0440\u0430\u044F \u0440\u043E\u0449\u0430", -150, -200, -70, -66, 5], ["\u0422\u043E\u043F\u0438", -16, -240, 70, -166, 8], ["\u0412\u043E\u043B\u0447\u044C\u044F \u0434\u043E\u0440\u043E\u0433\u0430", -60, -262, -16, -166, 11], ["\u0414\u0435\u0440\u0435\u0432\u043D\u044F \u0443 \u0434\u043E\u0440\u043E\u0433\u0438", -126, -218, -70, -176, 0], ["\u041B\u0430\u0433\u0435\u0440\u044C \u0433\u043E\u0431\u043B\u0438\u043D\u043E\u0432", -90, -300, -40, -244, 13], ["\u041F\u043E\u043B\u0435 \u0431\u0438\u0442\u0432\u044B", -40, -312, 34, -262, 16], ["\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u0447\u0438\u0439 \u0442\u0440\u0430\u043A\u0442", 70, -200, 150, -150, 15], ["\u0422\u0438\u0445\u0438\u0439 \u0414\u043E\u043B", 118, -250, 150, -206, 20], ["\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0439 \u043B\u0435\u0441", 34, -312, 150, -240, 22]];
var WB = [{ m: "b_padal", lv: 18, at: [98, -200], n: "\u041F\u0430\u0434\u0430\u043B\u044C\u0449\u0438\u043A \u0432\u044B\u0448\u0435\u043B \u043D\u0430 \u0442\u0440\u0430\u043A\u0442" }, { m: "b_two", lv: 28, at: [70, -270], n: "\u0414\u0432\u0443\u043B\u0438\u043A\u0438\u0439 \u043F\u043E\u043A\u0430\u0437\u0430\u043B \u0441\u0432\u043E\u0451 \u043B\u0438\u0446\u043E" }, { m: "b_crab", lv: 17, z: "n_coast", at: [2, 44], n: "\u041F\u0430\u043D\u0446\u0438\u0440\u043D\u0438\u043A \u0432\u044B\u0448\u0435\u043B \u0438\u0437 \u043C\u043E\u0440\u044F \u043D\u0430 \u0421\u043E\u043B\u0451\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433" }, { m: "b_yeti", lv: 29, z: "n_frost", at: [-30, -84], n: "\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0441\u0442\u0430\u0440\u0435\u0446 \u0441\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F \u043D\u0430 \u0411\u0435\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B" }, { m: "b_capt", lv: 19, z: "n_coast", at: [92, 34], n: "\u0413\u043D\u0438\u043B\u043E\u0437\u0443\u0431 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u043D\u0430 \u0421\u043E\u043B\u0451\u043D\u043E\u043C \u0431\u0435\u0440\u0435\u0433\u0443" }, { m: "b_frost", lv: 31, z: "n_frost", at: [62, -34], n: "\u0425\u043E\u0437\u044F\u0438\u043D \u043B\u0435\u0434\u043D\u0438\u043A\u0430 \u043F\u0440\u043E\u0441\u043D\u0443\u043B\u0441\u044F \u043D\u0430 \u0411\u0435\u043B\u043E\u043C \u043F\u0435\u0440\u0435\u0432\u0430\u043B\u0435" }, { m: "b_scorp", lv: 38, z: "n_sand", at: [-72, -30], n: "\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043C\u0430\u0442\u044C \u043F\u043E\u0434\u043D\u044F\u043B\u0430\u0441\u044C \u0438\u0437-\u043F\u043E\u0434 \u041A\u0440\u0430\u0441\u043D\u044B\u0445 \u043F\u0435\u0441\u043A\u043E\u0432" }];

// src/net/data2.js
var data2_exports = {};
__export(data2_exports, {
  ACH: () => ACH,
  CLAN_BUFF: () => CLAN_BUFF,
  CLAN_COST: () => CLAN_COST,
  CLAN_MAX: () => CLAN_MAX,
  CLASSES: () => CLASSES,
  DAILY: () => DAILY,
  DUTYN: () => DUTYN,
  EMOTES: () => EMOTES,
  EVENTS: () => EVENTS,
  FIRSTN: () => FIRSTN,
  INST: () => INST,
  LASTN: () => LASTN,
  NPCS: () => NPCS,
  QUESTS: () => QUESTS,
  RESET_COST: () => RESET_COST,
  RIGHTS: () => RIGHTS,
  ROLES: () => ROLES,
  SHOPS: () => SHOPS,
  SKILLS: () => SKILLS,
  SUBS: () => SUBS,
  TBOSS: () => TBOSS,
  TOWER: () => TOWER,
  clanNeed: () => clanNeed,
  clanUp: () => clanUp
});

// src/net/cdata.js
var CAVES = {
  // рудник: кольцевой ход, ключ ходит вместе с одним из стражников
  n_mine: { th: "mine", in: [0, 40, Math.PI], R: [[0, 40, 7, 6.5], [0, 14, 10, 8], [-32, 2, 9, 7], [-28, -30, 10, 8], [2, -42, 9, 7.5], [30, -26, 9, 7], [32, 4, 8, 7], [2, -14, 7, 6.5], [2, -78, 15, 12]], E: [[0, 1, 4.2, 5.5], [1, 2, 4, 5.2], [2, 3, 4, 5.2], [3, 4, 4, 5.2], [4, 5, 4, 5.2], [5, 6, 4, 5.2], [6, 1, 4, 5.2], [1, 7, 3.8, 5], [7, 4, 3.8, 5], [4, 8, 4.4, 5.6]] },
  // логово хрустальных пауков
  n_web: { th: "ice", in: [0, 46, Math.PI], R: [[0, 46, 7.5, 7], [6, 20, 9, 8], [-20, 2, 11, 10], [-34, -28, 9, 8], [-6, -30, 14, 12], [26, -18, 9, 8], [30, 10, 7, 7], [0, -78, 17, 14]], E: [[0, 1, 4.2, 5.6], [1, 2, 4.2, 5.6], [2, 3, 4, 5.4], [3, 4, 4.2, 5.6], [2, 4, 3.8, 5.2], [4, 5, 4, 5.4], [5, 6, 3.8, 5.2], [6, 1, 3.8, 5.2], [4, 7, 4.8, 6.4]] },
  // затерянное святилище
  n_vault: { th: "vault", in: [0, 48, Math.PI], R: [[0, 48, 8, 7.5], [0, 22, 11, 9], [-26, 14, 8, 7], [26, 14, 8, 7], [0, -10, 13, 10], [-30, -18, 9, 8], [30, -18, 9, 8], [0, -44, 10, 8], [0, -82, 18, 14]], E: [[0, 1, 4.4, 6], [1, 2, 4, 5.6], [1, 3, 4, 5.6], [1, 4, 4.6, 6.2], [2, 5, 3.8, 5.4], [3, 6, 3.8, 5.4], [5, 4, 4, 5.6], [6, 4, 4, 5.6], [4, 7, 4.6, 6.2], [7, 8, 5, 6.6]] },
  // улей
  n_hive: { th: "hive", in: [0, 52, Math.PI], R: [[0, 52, 8, 7], [0, 24, 10, 8.5], [-28, 14, 10, 9], [-40, -16, 11, 10], [-12, -14, 9, 8], [22, -4, 9, 8], [38, -30, 12, 10], [6, -42, 14, 12], [6, -88, 19, 15]], E: [[0, 1, 4.4, 5.8], [1, 2, 4, 5.4], [2, 3, 4.2, 5.6], [3, 4, 4, 5.4], [4, 5, 4, 5.4], [1, 5, 4, 5.4], [5, 6, 4.2, 5.6], [6, 7, 4.4, 5.8], [4, 7, 4, 5.4], [7, 8, 5, 6.8]], acid: [[-30, -4, 2.6], [-20, -15, 2.4], [6, -8, 2.6], [31, -17, 2.8], [22, -37, 2.6], [0, -28, 2.4]] }
};
var caveD = (C2, x, z) => {
  let b = -1e9;
  for (const r of C2.R) b = Math.max(b, r[2] - Math.hypot(x - r[0], z - r[1]));
  for (const e of C2.E) {
    const a2 = C2.R[e[0]], c = C2.R[e[1]], dx = c[0] - a2[0], dz = c[1] - a2[1], L2 = dx * dx + dz * dz, t = Math.max(0, Math.min(1, ((x - a2[0]) * dx + (z - a2[1]) * dz) / L2));
    b = Math.max(b, e[2] - Math.hypot(x - a2[0] - dx * t, z - a2[1] - dz * t));
  }
  return b;
};

// src/net/data2.js
var SKILLS = {};
var K = (w, id, lv, n, ty, mul, cd, mp, an, ic, c, d, p, v) => {
  SKILLS[id] = { id, w, lv, n, ty, mul, cd, mp, an, ic, c, d, p: p || {}, v: v || [] };
};
K("fist", "f_hammer", 1, "\u041A\u0443\u043B\u0430\u043A-\u043C\u043E\u043B\u043E\u0442", "heavy", 2.7, 5, 7, "heavyHit", "fist", "#ffd070", "\u041E\u0441\u043D\u043E\u0432\u0430 \u0448\u043A\u043E\u043B\u044B: \u0432\u0435\u0441\u044C \u0432\u0435\u0441 \u0442\u0435\u043B\u0430 \u0432 \u043E\u0434\u043D\u043E\u043C \u0443\u0434\u0430\u0440\u0435 \u043A\u0443\u043B\u0430\u043A\u043E\u043C. \u041B\u043E\u043C\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443.", { rng: 3, arc: 1.7, kb: 9, lunge: 3.2, wind: 0.36, big: 1, po: 46 }, [["\u0422\u044F\u0436\u0451\u043B\u044B\u0439 \u043A\u0443\u043B\u0430\u043A-\u043C\u043E\u043B\u043E\u0442", "\u0423\u0440\u043E\u043D +25%, \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u0431\u0440\u043E\u043D\u0438 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F", { mul: 1.25, pen: 0.25 }], ["\u0421\u043E\u043A\u0440\u0443\u0448\u0430\u044E\u0449\u0438\u0439 \u043A\u0443\u043B\u0430\u043A-\u043C\u043E\u043B\u043E\u0442", "\u0423\u0440\u043E\u043D +60%, \u043E\u0433\u043B\u0443\u0448\u0430\u0435\u0442, \u043D\u043E \u043E\u0442\u043A\u0430\u0442 \u0434\u043E\u043B\u044C\u0448\u0435", { mul: 1.6, cd: 1.4, st: { stun: 0.8 }, kb: 14 }]]);
K("fist", "f_stun", 3, "\u041E\u0433\u043B\u0443\u0448\u0430\u044E\u0449\u0438\u0439 \u043F\u0438\u043D\u043E\u043A", "strike", 1.6, 9, 9, "mFront", "aKick", "#ffa860", "\u041F\u0440\u044F\u043C\u043E\u0439 \u0443\u0434\u0430\u0440 \u043D\u043E\u0433\u043E\u0439 \u0432 \u0433\u0440\u0443\u0434\u044C. \u0412\u0440\u0430\u0433 \u043E\u0433\u043B\u0443\u0448\u0451\u043D.", { rng: 2.8, arc: 1.2, kb: 5, lunge: 3.4, wind: 0.24, po: 24, st: { stun: 1.6 } }, [["\u0412\u044B\u0431\u0438\u0442\u044C \u0434\u0443\u0445", "\u041E\u0433\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430 3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B, \u043E\u0442\u043A\u0430\u0442 \u0434\u043E\u043B\u044C\u0448\u0435", { cd: 1.3, st: { stun: 3 } }], ["\u0412\u044B\u0448\u0438\u0431\u0438\u0442\u044C \u0434\u0432\u0435\u0440\u044C", "\u0412\u0440\u0430\u0433 \u0443\u043B\u0435\u0442\u0430\u0435\u0442 \u0438 \u0441\u0431\u0438\u0432\u0430\u0435\u0442 \u0434\u0440\u0443\u0433\u0438\u0445, \u0443\u0440\u043E\u043D +60%", { mul: 1.6, kb: 20, big: 1 }]]);
K("fist", "f_combo", 5, "\u041A\u043E\u043C\u0431\u043E", "combo", 0, 18, 16, "flexUp", "multi", "#ffe0a0", "\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0441\u0435\u0440\u0438\u044F \u0438\u0437 \u0432\u0430\u0448\u0438\u0445 \u043F\u0440\u0438\u0451\u043C\u043E\u0432. \u0421\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0435\u0451 \u0441\u0430\u043C\u0438 \u0432 \xAB\u0428\u043A\u043E\u043B\u0435\xBB: \u0441 \u0443\u0440\u043E\u0432\u043D\u0435\u043C \u0443\u0434\u0430\u0440\u043E\u0432 \u0432 \u0441\u0435\u0440\u0438\u0438 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0431\u043E\u043B\u044C\u0448\u0435. \u0421\u0431\u0438\u0442\u044C \u0441\u0435\u0440\u0438\u044E \u043D\u0435\u043B\u044C\u0437\u044F.", { k0: 0.7, grow: 0.1, fast: 1.12 }, [["\u0411\u044B\u0441\u0442\u0440\u043E\u0435 \u043A\u043E\u043C\u0431\u043E", "\u041F\u0440\u0438\u0451\u043C\u044B \u0441\u043B\u0435\u0434\u0443\u044E\u0442 \u043D\u0430 \u0442\u0440\u0435\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435", { fast: 1.5 }], ["\u0423\u0440\u0430\u0433\u0430\u043D\u043D\u043E\u0435 \u043A\u043E\u043C\u0431\u043E", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043D\u0430 \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C", { grow: 0.25 }]]);
K("fist", "f_scorp", 8, "\u0423\u0434\u0430\u0440 \u0441\u043A\u043E\u0440\u043F\u0438\u043E\u043D\u0430", "strike", 3, 10, 13, "mScorp", "scorpg", "#ff8a6a", "\u041F\u0440\u044B\u0436\u043E\u043A \u043D\u0430 \u0440\u0443\u043A\u0438 \u2014 \u0438 \u043E\u0431\u0435 \u043D\u043E\u0433\u0438 \u0431\u044C\u044E\u0442 \u0441\u0432\u0435\u0440\u0445\u0443, \u043A\u0430\u043A \u0436\u0430\u043B\u043E. \u0427\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u0431\u0440\u043E\u043D\u0438 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F.", { rng: 3, arc: 1.5, kb: 8, lunge: 5.6, wind: 0.42, pen: 0.25, po: 32, big: 1 }, [["\u042F\u0434\u043E\u0432\u0438\u0442\u043E\u0435 \u0436\u0430\u043B\u043E", "\u0423\u0434\u0430\u0440 \u043E\u0442\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043D\u0430 6 \u0441\u0435\u043A\u0443\u043D\u0434", { st: { poison: 6 } }], ["\u0421\u043A\u0432\u043E\u0437\u044C \u043F\u0430\u043D\u0446\u0438\u0440\u044C", "\u0411\u0440\u043E\u043D\u044F \u0432\u0440\u0430\u0433\u0430 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441\u043E\u0432\u0441\u0435\u043C", { pen: 1, mul: 1.1 }]]);
K("fist", "f_tail", 11, "\u0425\u0432\u043E\u0441\u0442 \u0434\u0440\u0430\u043A\u043E\u043D\u0430", "strike", 2.6, 8, 12, "mSpinK", "dragon", "#6ad8ff", "\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u2014 \u0438 \u043F\u044F\u0442\u043A\u0430 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0434\u0443\u0433\u0443 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \u0433\u043E\u043B\u043E\u0432\u044B. \u0421\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443 \u0432\u0441\u0435\u043C, \u043A\u0442\u043E \u0440\u044F\u0434\u043E\u043C.", { rng: 3.2, arc: 3.4, kb: 6, lunge: 2.6, wind: 0.3, po: 44 }, [["\u041F\u043E\u043B\u043D\u044B\u0439 \u043E\u0431\u043E\u0440\u043E\u0442", "\u0411\u044C\u0451\u0442 \u0432\u0441\u0435\u0445 \u0432\u043E\u043A\u0440\u0443\u0433", { arc: 6.3, rng: 3.6 }], ["\u0422\u043E\u0447\u043D\u043E \u0432 \u0433\u043E\u043B\u043E\u0432\u0443", "\u0427\u0430\u0449\u0435 \u043A\u0440\u0438\u0442, \u043E\u0433\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430 \u043C\u0438\u0433", { crit: 0.35, arc: 1.6, st: { stun: 0.9 } }]]);
K("fist", "f_knee", 14, "\u041A\u043E\u043B\u0435\u043D\u043E-\u043C\u043E\u043B\u043E\u0442", "leap", 3.5, 14, 17, "mKneeG", "knee", "#ffc04a", "\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u0440\u044B\u0436\u043E\u043A, \u0438 \u043A\u043E\u043B\u0435\u043D\u043E \u043F\u0430\u0434\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u0443 \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u0443.", { D: 9, r: 2.3, h: 2.8, kb: 7, big: 1, po: 60, st: { stun: 1.6 } }, [["\u0421\u0432\u0435\u0440\u0445\u0443 \u0432\u043D\u0438\u0437", "\u0412\u043E\u043B\u043D\u0430 \u0432\u0434\u0432\u043E\u0435 \u0448\u0438\u0440\u0435", { r: 4.2 }], ["\u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A", "\u041C\u043E\u0436\u043D\u043E \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C \u0434\u0432\u0430 \u0440\u0430\u0437\u0430 \u043F\u043E\u0434\u0440\u044F\u0434", { charges: 2, mul: 0.75 }]]);
K("fist", "f_mantra", 16, "\u041C\u0430\u043D\u0442\u0440\u0430", "buff", 0, 45, 14, "kneelPray", "lotus", "#c8b0ff", "\u041E\u0434\u043D\u043E \u0441\u043B\u043E\u0432\u043E \u2014 \u0438 \u0442\u0435\u043B\u043E \u0441\u043B\u0443\u0448\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0430\u0447\u0435. \u041A\u0430\u043A\u043E\u0435 \u0438\u043C\u0435\u043D\u043D\u043E, \u0432\u044B \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0432 \xAB\u0428\u043A\u043E\u043B\u0435\xBB.", { t: 7 }, [["\u0414\u043E\u043B\u0433\u0430\u044F \u043C\u0430\u043D\u0442\u0440\u0430", "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 12 \u0441\u0435\u043A\u0443\u043D\u0434", { t: 12 }], ["\u0425\u043E\u0440", "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0438 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0440\u044F\u0434\u043E\u043C", { party: 1 }]]);
K("fist", "f_air", 18, "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0431\u043B\u043E\u043A", "guard", 0, 20, 14, "guardS", "aRing", "#d8f0ff", "\u041A\u0443\u043B\u0430\u043A\u0438 \u043A\u0440\u0443\u0442\u044F\u0442\u0441\u044F \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E, \u0447\u0442\u043E \u0432\u043E\u0437\u0434\u0443\u0445 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0441\u0442\u0435\u043D\u043E\u0439. \u0422\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u043E\u0447\u0442\u0438 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442.", { t: 3.2, k: 0.92, kb: 6 }, [["\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0441\u0451", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u0443 80% \u0443\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u043E\u0433\u043E", { ret: 0.8 }], ["\u041E\u0431\u0449\u0430\u044F \u0441\u0442\u0435\u043D\u0430", "\u041F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", { party: 1, k: 0.6 }]]);
K("fist", "f_swift", 20, "\u0421\u0442\u0440\u0435\u043C\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0443\u0440\u0430\u0433\u0430\u043D\u0430", "buff", 0, 34, 18, "rage", "wind", "#a0ffd8", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0432\u044B \u0434\u0432\u0438\u0433\u0430\u0435\u0442\u0435\u0441\u044C \u0438 \u0431\u044C\u0451\u0442\u0435 \u0432\u0434\u0432\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043C \u043E\u0431\u044B\u0447\u043D\u043E.", { t: 8, buff: { spd: 0.6 } }, [["\u042F\u0441\u043D\u043E\u0441\u0442\u044C", "\u041C\u0438\u0440 \u0432\u044F\u0437\u043D\u0435\u0442: \u0442\u0440\u0435\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u043C\u0438\u043C\u043E, \u043A\u0440\u0438\u0442\u044B \u0447\u0430\u0449\u0435", { evade: 0.34, buff: { spd: 0.5, crit: 0.2 } }], ["\u0411\u0443\u0439\u043D\u044B\u0435 \u043A\u0443\u043B\u0430\u043A\u0438", "\u0418 \u0443\u0440\u043E\u043D +35%", { buff: { spd: 0.5, dmg: 0.35 } }]]);
K("fist", "f_tornado", 24, "\u0425\u043B\u0435\u0449\u0443\u0449\u0438\u0439 \u0432\u0435\u0442\u0435\u0440", "spin", 0.85, 26, 24, "whirlW", "spiral", "#b8e8ff", "\u0412\u044B \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435\u0441\u044C \u0432\u0438\u0445\u0440\u0435\u043C: \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0432\u0430\u0441 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u044C, \u0430 \u0432\u0441\u0451 \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0443\u0434\u0430\u0440 \u0437\u0430 \u0443\u0434\u0430\u0440\u043E\u043C.", { r: 3.4, n: 12, dt: 0.25, kb: 2, inv: 3.1, move: 1 }, [["\u0412\u043E\u0440\u043E\u043D\u043A\u0430", "\u0417\u0430\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0432\u043D\u0443\u0442\u0440\u044C", { pull: 1 }], ["\u0411\u0443\u0440\u044F", "\u0412\u0438\u0445\u0440\u044C \u0448\u0438\u0440\u0435 \u0438 \u0434\u0435\u0440\u0436\u0438\u0442\u0441\u044F \u0434\u043E\u043B\u044C\u0448\u0435", { r: 4.6, n: 16, inv: 4.1, cd: 1.2 }]]);
K("fist", "f_spirit", 28, "\u0412\u044B\u0431\u0440\u043E\u0441 \u0434\u0443\u0445\u0430", "cone", 6.2, 28, 34, "castFwd", "chi", "#9ab0ff", "\u041E\u0431\u0435 \u043B\u0430\u0434\u043E\u043D\u0438 \u0432\u043F\u0435\u0440\u0451\u0434, \u0438 \u0432\u0441\u044F \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u0430\u044F \u0441\u0438\u043B\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0440\u0430\u0437\u043E\u043C. \u0411\u0440\u043E\u043D\u044F \u043D\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442.", { L: 8, arc: 1.1, kb: 14, wind: 0.5, big: 1, pen: 1, po: 60 }, [["\u041B\u0443\u0447 \u0434\u0443\u0445\u0430", "\u0423\u0436\u0435, \u0437\u0430\u0442\u043E \u0432\u0434\u0432\u043E\u0435 \u0434\u0430\u043B\u044C\u0448\u0435", { L: 15, arc: 0.45, mul: 1.15 }], ["\u0412\u043E\u043B\u043D\u0430 \u0443\u0432\u0435\u0447\u0438\u0439", "\u0412\u0441\u0435 \u0437\u0430\u0434\u0435\u0442\u044B\u0435 \u0438\u0441\u0442\u0435\u043A\u0430\u044E\u0442 \u043A\u0440\u043E\u0432\u044C\u044E \u0438 \u0441\u043B\u0430\u0431\u0435\u044E\u0442", { st: { bleed: 7, weak: 7 } }]]);
K("sword", "s_bash", 1, "\u0418\u043C\u043F\u0443\u043B\u044C\u0441 \u0449\u0438\u0442\u0430", "cone", 1.9, 7, 8, "bash", "shield", "#ffb84a", "\u0412\u043E\u043B\u043D\u0430 \u043E\u0442 \u0449\u0438\u0442\u0430 \u0441\u0431\u0438\u0432\u0430\u0435\u0442 \u0441 \u043D\u043E\u0433.", { L: 5, arc: 1.3, kb: 10, st: { stun: 1 } }, [["\u0421\u0442\u0435\u043D\u0430", "\u0420\u0430\u0434\u0438\u0443\u0441 \u0431\u043E\u043B\u044C\u0448\u0435, \u221220% \u0443\u0440\u043E\u043D\u0430 \u0432\u0440\u0430\u0433\u043E\u0432 \u043D\u0430 5 \u0441", { L: 7, st: { stun: 0.8, weak: 5 } }], ["\u0412\u044B\u043F\u0430\u0434 \u0449\u0438\u0442\u043E\u043C", "\u0420\u044B\u0432\u043E\u043A \u0432\u043F\u0435\u0440\u0451\u0434 \u043F\u0435\u0440\u0435\u0434 \u0443\u0434\u0430\u0440\u043E\u043C", { lunge: 4, mul: 1.2 }]]);
K("sword", "s_guard", 4, "\u0413\u043B\u0443\u0445\u0430\u044F \u043E\u0431\u043E\u0440\u043E\u043D\u0430", "guard", 0, 14, 12, "guardS", "shield2", "#c8d8f0", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0449\u0438\u0442 \u0434\u0435\u0440\u0436\u0438\u0442 80% \u0443\u0440\u043E\u043D\u0430.", { t: 4, k: 0.8 }, [["\u0412\u043E\u0437\u0432\u0440\u0430\u0442", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 60% \u0443\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u043D\u0430", { ret: 0.6 }], ["\u041F\u0440\u0438\u043A\u0440\u044B\u0442\u044C \u0432\u0441\u0435\u0445", "\u0417\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0440\u044F\u0434\u043E\u043C", { party: 1, k: 0.5 }]]);
K("sword", "s_cross", 8, "\u041A\u0440\u0435\u0441\u0442\u043E\u0432\u043E\u0439 \u0440\u0430\u0437\u0440\u0435\u0437", "strike", 1.9, 10, 14, "slash1", "cross", "#ffe8c0", "\u0414\u0432\u0430 \u0443\u0434\u0430\u0440\u0430 \u043A\u0440\u0435\u0441\u0442-\u043D\u0430\u043A\u0440\u0435\u0441\u0442, \u043A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435.", { rng: 2.7, arc: 2, n: 2, dt: 0.3, seq: ["slash1", "slash2"], st: { bleed: 5 } }, [["\u0413\u043B\u0443\u0431\u043E\u043A\u043E", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u0432\u0434\u0432\u043E\u0435 \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { bleedK: 2 }], ["\u0411\u044B\u0441\u0442\u0440\u043E", "\u041E\u0442\u043A\u0430\u0442 \u221240%", { cd: 0.6 }]]);
K("sword", "s_zone", 14, "\u0421\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C \u0441\u0442\u0440\u043E\u044F", "zone", 0, 40, 30, "shieldOver", "circle", "#ffd070", "\u041A\u0440\u0443\u0433, \u0433\u0434\u0435 \u0432\u044B \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043A\u0440\u0435\u043F\u0447\u0435 \u0438 \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", { r: 5, dur: 10, buff: { dmg: 0.15, def: 0.2 } }, [["\u0428\u0438\u0440\u0435 \u043A\u0440\u0443\u0433", "\u0420\u0430\u0434\u0438\u0443\u0441 +60%", { r: 8 }], ["\u041A\u043B\u044F\u0442\u0432\u0430", "\u041A\u0440\u0443\u0433 \u0435\u0449\u0451 \u0438 \u043B\u0435\u0447\u0438\u0442", { heal: 0.02 }]]);
K("great", "g_cleave", 1, "\u0420\u0430\u0441\u0441\u0435\u0447\u0435\u043D\u0438\u0435", "strike", 2.5, 7, 9, "gsw2", "slash", "#ffd0a0", "\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0434\u0443\u0433\u0430 \u043D\u0430 \u0432\u0441\u0435\u0445 \u043F\u0435\u0440\u0435\u0434 \u0432\u0430\u043C\u0438.", { rng: 3.6, arc: 3, kb: 6, wind: 0.1 }, [["\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u0440\u0443\u0433", "\u0411\u044C\u0451\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u0441\u0435\u0431\u044F", { arc: 6.3 }], ["\u041A\u0430\u0437\u043D\u044C", "+80% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0440\u0430\u0433\u0430\u043C \u043D\u0438\u0436\u0435 35% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { exec: 0.8 }]]);
K("great", "g_leap", 4, "\u041F\u0440\u044B\u0436\u043E\u043A \u0441 \u0443\u0434\u0430\u0440\u043E\u043C", "leap", 3.1, 12, 15, "leapSm", "leap", "#ffb070", "\u041F\u0440\u044B\u0436\u043E\u043A \u043A \u0432\u0440\u0430\u0433\u0443, \u0437\u0435\u043C\u043B\u044F \u0442\u0440\u0435\u0441\u043A\u0430\u0435\u0442\u0441\u044F.", { r: 3.4, D: 10, kb: 7, st: { stun: 0.8 } }, [["\u041A\u0440\u0430\u0442\u0435\u0440", "\u0420\u0430\u0434\u0438\u0443\u0441 \u0431\u043E\u043B\u044C\u0448\u0435", { r: 5 }], ["\u0414\u0432\u0430\u0436\u0434\u044B", "\u041E\u0442\u043A\u0430\u0442 \u0432\u0434\u0432\u043E\u0435 \u043A\u043E\u0440\u043E\u0447\u0435", { cd: 0.5, mul: 0.8 }]]);
K("great", "g_spin", 8, "\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u043C\u0435\u0440\u0447", "spin", 0.85, 16, 20, "spinTail", "whirl", "#e0e8ff", "\u0428\u0435\u0441\u0442\u044C \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432 \u0441 \u043C\u0435\u0447\u043E\u043C.", { r: 3.6, n: 6, dt: 0.24, kb: 4 }, [["\u0411\u0435\u0433 \u0432 \u0441\u043C\u0435\u0440\u0447\u0435", "\u041C\u043E\u0436\u043D\u043E \u0431\u0435\u0436\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435", { spd: 0.4 }], ["\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0439 \u0441\u043C\u0435\u0440\u0447", "\u041B\u0435\u0447\u0438\u0442 \u043D\u0430 10% \u0443\u0440\u043E\u043D\u0430", { leech: 0.1 }]]);
K("great", "g_wave", 14, "\u0412\u043E\u043B\u043D\u0430 \u043A\u043B\u0438\u043D\u043A\u0430", "proj", 3.8, 18, 24, "gsw1", "wave", "#ffe0b0", "\u0420\u0430\u0437\u0440\u0435\u0437 \u043B\u0435\u0442\u0438\u0442 \u043D\u0430 \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432.", { r: 1.5, v: 20, L: 20, pierce: 1, kb: 6, wind: 0.4, look: "arc" }, [["\u0422\u0440\u0438 \u0432\u043E\u043B\u043D\u044B", "\u0412\u0435\u0435\u0440\u043E\u043C, \u043F\u043E 55%", { n: 3, spread: 0.35, mul: 0.55 }], ["\u0422\u044F\u0436\u0451\u043B\u0430\u044F \u0432\u043E\u043B\u043D\u0430", "\u041E\u0433\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430 1.5 \u0441", { st: { stun: 1.5 } }]]);
K("katana", "k_iai", 1, "\u0418\u0430\u0439\u0434\u043E", "dash", 2.6, 7, 9, "kat1", "dashcut", "#dff0ff", "\u041C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u044B\u0439 \u0440\u044B\u0432\u043E\u043A \u0441 \u0440\u0430\u0437\u0440\u0435\u0437\u043E\u043C.", { D: 7, w: 1.4 }, [["\u0412\u043E\u0437\u0432\u0440\u0430\u0442", "\u0412\u0442\u043E\u0440\u043E\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0437\u0430\u0434", { back: 1 }], ["\u0422\u043E\u0447\u043A\u0430", "+30% \u043A \u0448\u0430\u043D\u0441\u0443 \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u0430", { crit: 0.3 }]]);
K("katana", "k_petal", 4, "\u041B\u0435\u043F\u0435\u0441\u0442\u043A\u0438", "aoe", 0.7, 11, 14, "kat4", "petal", "#ffb8d8", "\u0412\u0438\u0445\u0440\u044C \u0440\u0430\u0437\u0440\u0435\u0437\u043E\u0432 \u0432\u043E\u043A\u0440\u0443\u0433.", { r: 3.4, n: 6, dt: 0.14 }, [["\u041C\u0435\u0442\u0435\u043B\u044C", "\u0420\u0430\u0434\u0438\u0443\u0441 5 \u043C\u0435\u0442\u0440\u043E\u0432", { r: 5 }], ["\u0411\u0430\u0433\u0440\u043E\u0432\u044B\u0435 \u043B\u0435\u043F\u0435\u0441\u0442\u043A\u0438", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435", { st: { bleed: 5 } }]]);
K("katana", "k_stance", 8, "\u0421\u0442\u043E\u0439\u043A\u0430 \u0432\u0435\u0442\u0440\u0430", "buff", 0, 24, 16, "kat3", "wind", "#a8f0d8", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0438 \u043A\u0440\u0438\u0442\u044B \u043D\u0430 \u0432\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434.", { t: 8, buff: { spd: 0.2, crit: 0.2 } }, [["\u0421\u0442\u043E\u0439\u043A\u0430 \u043A\u0430\u043C\u043D\u044F", "\u0412\u043C\u0435\u0441\u0442\u043E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u2014 \u0437\u0430\u0449\u0438\u0442\u0430", { buff: { def: 0.3, crit: 0.15 } }], ["\u0421\u0442\u043E\u0439\u043A\u0430 \u043E\u0433\u043D\u044F", "\u0412\u043C\u0435\u0441\u0442\u043E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u2014 \u0443\u0440\u043E\u043D", { buff: { dmg: 0.25, crit: 0.1 } }]]);
K("katana", "k_moon", 14, "\u041B\u0443\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u0440\u0435\u0437", "strike", 5.4, 22, 28, "kat4", "moon", "#c8d0ff", "\u041E\u0434\u043D\u0430 \u0447\u0435\u0440\u0442\u0430. \u041E\u0431\u044B\u0447\u043D\u043E \u0445\u0432\u0430\u0442\u0430\u0435\u0442.", { rng: 4.5, arc: 2.2, wind: 0.5, kb: 5, big: 1 }, [["\u041F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446", "\u041B\u0435\u0442\u0438\u0442 \u0432\u043F\u0435\u0440\u0451\u0434", { ty: "proj", v: 24, L: 16, r: 1.6, pierce: 1, look: "arc", mul: 0.8 }], ["\u041D\u043E\u0432\u043E\u043B\u0443\u043D\u0438\u0435", "\u0415\u0441\u043B\u0438 \u0434\u043E\u0431\u044C\u0451\u0442 \u2014 \u043E\u0442\u043A\u0430\u0442 \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u0441\u044F", { reset: 1 }]]);
K("daggers", "d_back", 1, "\u0417\u0430 \u0441\u043F\u0438\u043D\u0443", "blink", 2.3, 8, 9, "dag3", "back", "#c8a8ff", "\u0412\u043E\u0437\u043D\u0438\u043A\u0430\u0435\u0442\u0435 \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439 \u0432\u0440\u0430\u0433\u0430 \u0438 \u0431\u044C\u0451\u0442\u0435.", { D: 10, behind: 1, rng: 2.4 }, [["\u041C\u0435\u0442\u043A\u0430", "\u0426\u0435\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 +15% \u0443\u0440\u043E\u043D\u0430 6 \u0441", { st: { mark: 6 } }], ["\u0414\u0432\u0430\u0436\u0434\u044B", "\u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430", { charges: 2 }]]);
K("daggers", "d_fan", 4, "\u0412\u0435\u0435\u0440 \u043D\u043E\u0436\u0435\u0439", "proj", 0.75, 9, 12, "throwOver", "fan", "#e0e8ff", "\u0421\u0435\u043C\u044C \u043D\u043E\u0436\u0435\u0439 \u0432\u0435\u0435\u0440\u043E\u043C.", { n: 7, spread: 1.4, r: 0.25, v: 22, L: 11, look: "knife", once: 0 }, [["\u041A\u0440\u0443\u0433\u043E\u043C", "\u0414\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043D\u043E\u0436\u0435\u0439 \u0432\u043E \u0432\u0441\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B", { n: 12, spread: 6.28 }], ["\u041E\u0442\u0440\u0430\u0432\u0430", "\u042F\u0434 \u043D\u0430 6 \u0441\u0435\u043A\u0443\u043D\u0434", { st: { poison: 6 } }]]);
K("daggers", "d_hide", 8, "\u0422\u0435\u043D\u044C", "stealth", 0, 22, 16, "crouch", "hide", "#8a8ab0", "\u0412\u0440\u0430\u0433\u0438 \u0442\u0435\u0440\u044F\u044E\u0442 \u0432\u0430\u0441 \u043D\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434. \u0423\u0434\u0430\u0440 \u0438\u0437 \u0442\u0435\u043D\u0438 \u2014 \u0434\u0432\u043E\u0439\u043D\u043E\u0439.", { t: 5, first: 1 }, [["\u0414\u043E\u043B\u0433\u0430\u044F \u0442\u0435\u043D\u044C", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434", { t: 8 }], ["\u0414\u044B\u043C\u043E\u0432\u0430\u044F \u0448\u0430\u0448\u043A\u0430", "\u0421\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", { party: 1, t: 4 }]]);
K("daggers", "d_dance", 14, "\u0422\u0430\u043D\u0435\u0446 \u0441\u043C\u0435\u0440\u0442\u0438", "strike", 0.8, 20, 26, "dag4", "multi", "#ff9ac0", "\u0414\u0435\u0441\u044F\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0437\u043E\u0432, \u0432\u044B \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u044B.", { rng: 3.2, arc: 6.3, n: 10, dt: 0.12, inv: 1, seq: ["dag1", "dag2", "dag3", "dag4"] }, [["\u041D\u0430 \u0432\u0441\u0435\u0445", "\u041F\u0440\u044B\u0433\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u0440\u0430\u0433\u0430\u043C\u0438", { jump: 1 }], ["\u0421\u043E\u043B\u043E", "\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u043E\u0434\u043D\u043E\u043C\u0443, \u0443\u0440\u043E\u043D +50%", { mul: 1.5, one: 1 }]]);
K("spear", "p_thrust", 1, "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u0443\u043A\u043E\u043B", "beam", 2.4, 6, 8, "spr1", "spear", "#d0f0ff", "\u041F\u0440\u043E\u043D\u0437\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043B\u0438\u043D\u0438\u0438.", { L: 7, w: 1.2, wind: 0.2, kb: 4 }, [["\u0414\u0430\u043B\u044C\u043D\u0438\u0439", "\u0414\u0435\u0441\u044F\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432", { L: 10 }], ["\u0422\u0440\u043E\u0439\u043D\u043E\u0439", "\u0422\u0440\u0438 \u0443\u043A\u043E\u043B\u0430 \u043F\u043E 45%", { n: 3, dt: 0.2, mul: 0.45 }]]);
K("spear", "p_sweep", 4, "\u041F\u043E\u0434\u0441\u0435\u0447\u043A\u0430", "aoe", 1.7, 10, 12, "spr3", "sweep", "#c8ffe0", "\u041A\u0440\u0443\u0433\u043E\u0432\u043E\u0439 \u0443\u0434\u0430\u0440 \u0434\u0440\u0435\u0432\u043A\u043E\u043C, \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435.", { r: 4, kb: 4, st: { slow: 4 } }, [["\u0421\u0442\u0430\u0449\u0438\u0442\u044C", "\u0421\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u043A \u0441\u0435\u0431\u0435", { pull: 1 }], ["\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0443\u0442\u044C", "\u041E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0434\u0430\u043B\u0435\u043A\u043E", { kb: 16 }]]);
K("spear", "p_jump", 8, "\u041F\u0440\u044B\u0436\u043E\u043A \u0434\u0440\u0430\u043A\u043E\u043D\u0430", "leap", 3.3, 14, 18, "leapSm", "leap", "#8ac8ff", "\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u0440\u044B\u0436\u043E\u043A \u0438 \u0443\u0434\u0430\u0440 \u0441\u0432\u0435\u0440\u0445\u0443.", { r: 2.8, D: 13, h: 5, inv: 1 }, [["\u041F\u043B\u0430\u043C\u044F \u0434\u0440\u0430\u043A\u043E\u043D\u0430", "\u041F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442", { st: { burn: 5 } }], ["\u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0439 \u0433\u043E\u0441\u0442\u044C", "\u041F\u043E\u0441\u043B\u0435 \u0443\u0434\u0430\u0440\u0430 \u2014 \u0435\u0449\u0451 \u043F\u0440\u044B\u0436\u043E\u043A", { charges: 2, mul: 0.75 }]]);
K("spear", "p_rain", 14, "\u0414\u043E\u0436\u0434\u044C \u043A\u043E\u043F\u0438\u0439", "rain", 1.1, 22, 26, "castUp", "rain", "#a8d8ff", "\u041F\u0440\u0438\u0437\u0440\u0430\u0447\u043D\u044B\u0435 \u043A\u043E\u043F\u044C\u044F \u043F\u0430\u0434\u0430\u044E\u0442 \u043D\u0430 \u0432\u0440\u0430\u0433\u043E\u0432.", { r: 1.6, R: 5, n: 10, dt: 0.16, D: 14, look: "spear" }, [["\u0413\u0443\u0449\u0435", "\u0428\u0435\u0441\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043A\u043E\u043F\u0438\u0439", { n: 16 }], ["\u041F\u0440\u0438\u0433\u0432\u043E\u0437\u0434\u0438\u0442\u044C", "\u0414\u0435\u0440\u0436\u0430\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435", { st: { root: 2 } }]]);
K("hammer", "m_quake", 1, "\u0417\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441", "aoe", 2.3, 8, 10, "ham2", "quake", "#d8b080", "\u0423\u0434\u0430\u0440 \u0432 \u0437\u0435\u043C\u043B\u044E, \u0432\u043E\u043B\u043D\u0430 \u0432\u043E\u043A\u0440\u0443\u0433.", { r: 4, wind: 0.3, kb: 5, st: { stun: 0.7 } }, [["\u0420\u0430\u0437\u043B\u043E\u043C", "\u0422\u0440\u0435\u0449\u0438\u043D\u0430 \u0432\u043F\u0435\u0440\u0451\u0434 \u0432\u043C\u0435\u0441\u0442\u043E \u043A\u0440\u0443\u0433\u0430", { ty: "beam", L: 10, w: 2.2, mul: 1.25 }], ["\u0422\u043E\u043B\u0447\u043A\u0438", "\u0422\u0440\u0438 \u0432\u043E\u043B\u043D\u044B \u043F\u043E 45%", { n: 3, dt: 0.45, mul: 0.45 }]]);
K("hammer", "m_break", 4, "\u0414\u0440\u043E\u0431\u0438\u0442\u0435\u043B\u044C", "strike", 3.2, 11, 13, "ham1", "break", "#ffb080", "\u041A\u0440\u0443\u0448\u0438\u0442 \u0431\u0440\u043E\u043D\u044E: \u0446\u0435\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.", { rng: 2.9, arc: 1.4, wind: 0.25, st: { mark: 8 } }, [["\u0412 \u043A\u043E\u043B\u0435\u043D\u043E", "\u0417\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u043D\u0430\u0434\u043E\u043B\u0433\u043E", { st: { mark: 6, slow: 8 } }], ["\u041F\u043E \u0442\u0435\u043C\u0435\u0447\u043A\u0443", "\u041E\u0433\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430 2 \u0441", { st: { stun: 2 } }]]);
K("hammer", "m_wall", 8, "\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u0436\u0430", "buff", 0, 26, 16, "flexUp", "stone", "#b8b0a0", "\u0414\u0435\u0441\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221235%.", { t: 10, buff: { def: 0.35 } }, [["\u041D\u0430 \u0432\u0441\u0435\u0445", "\u0418 \u043A\u043E\u043C\u0430\u043D\u0434\u0435: \u221220%", { party: 1, buff: { def: 0.2 } }], ["\u041B\u0430\u0432\u0438\u043D\u0430", "\u0415\u0449\u0451 \u0438 +20% \u0443\u0440\u043E\u043D\u0430", { buff: { def: 0.25, dmg: 0.2 } }]]);
K("hammer", "m_star", 14, "\u041F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430", "leap", 4.8, 24, 30, "leapSm", "star", "#ffe08a", "\u041F\u0440\u044B\u0436\u043E\u043A, \u0430 \u043F\u043E\u0442\u043E\u043C \u044F\u043C\u0430.", { r: 5.5, D: 11, h: 6, kb: 12, st: { stun: 1.6 } }, [["\u041C\u0435\u0442\u0435\u043E\u0440", "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0433\u043E\u0440\u044F\u0449\u0443\u044E \u0437\u0435\u043C\u043B\u044E", { burnz: 1 }], ["\u0422\u044F\u0436\u0435\u043B\u0435\u0435", "\u0423\u0440\u043E\u043D +35%, \u043E\u0442\u043A\u0430\u0442 \u0434\u043E\u043B\u044C\u0448\u0435", { mul: 1.35, cd: 1.25 }]]);
K("bow", "b_power", 1, "\u0422\u044F\u0436\u0451\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u0430", "proj", 2.8, 6, 8, "bowS", "arrow", "#ffe8b0", "\u041D\u0430\u0442\u044F\u043D\u0443\u0442\u044C \u0434\u043E \u0443\u0445\u0430 \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C.", { r: 0.35, v: 34, L: 24, pierce: 1, wind: 0.5, look: "arrow", kb: 5 }, [["\u0412\u0437\u0440\u044B\u0432\u043D\u0430\u044F", "\u0412\u0437\u0440\u044B\u0432 \u043F\u0440\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0438", { boom: 3, pierce: 0 }], ["\u0412 \u0433\u043B\u0430\u0437", "+35% \u043A \u0448\u0430\u043D\u0441\u0443 \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u0430", { crit: 0.35 }]]);
K("bow", "b_multi", 4, "\u0412\u0435\u0435\u0440 \u0441\u0442\u0440\u0435\u043B", "proj", 0.95, 9, 12, "bowS", "fan", "#c8f0a0", "\u041F\u044F\u0442\u044C \u0441\u0442\u0440\u0435\u043B \u0440\u0430\u0437\u043E\u043C.", { n: 5, spread: 0.7, r: 0.3, v: 28, L: 15, wind: 0.35, look: "arrow" }, [["\u0414\u0435\u0432\u044F\u0442\u044C", "\u0414\u0435\u0432\u044F\u0442\u044C \u0441\u0442\u0440\u0435\u043B", { n: 9, mul: 0.75 }], ["\u041B\u0435\u0434\u044F\u043D\u044B\u0435", "\u0417\u0430\u043C\u0435\u0434\u043B\u044F\u044E\u0442", { st: { slow: 4 } }]]);
K("bow", "b_back", 8, "\u041E\u0442\u0441\u043A\u043E\u043A", "dash", 1.4, 9, 10, "dodgeB", "hop", "#a8ffd0", "\u041F\u0440\u044B\u0436\u043E\u043A \u043D\u0430\u0437\u0430\u0434 \u0441 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u043E\u043C.", { D: -6, shot: 1, w: 1.2 }, [["\u0428\u0438\u043F\u044B", "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043A\u0430\u043F\u043A\u0430\u043D", { trap: 1 }], ["\u041B\u0451\u0433\u043A\u043E\u0441\u0442\u044C", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +25% \u043D\u0430 4 \u0441", { buff: { spd: 0.25 }, t: 4 }]]);
K("bow", "b_rain", 14, "\u041B\u0438\u0432\u0435\u043D\u044C \u0441\u0442\u0440\u0435\u043B", "rain", 0.85, 20, 26, "castUp", "rain", "#ffd890", "\u041D\u0435\u0431\u043E \u0442\u0435\u043C\u043D\u0435\u0435\u0442 \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E.", { r: 1.5, R: 5.5, n: 14, dt: 0.12, D: 20, look: "arrow" }, [["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439", "\u041F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442", { st: { burn: 4 } }], ["\u041F\u0440\u0438\u0446\u0435\u043B\u044C\u043D\u044B\u0439", "\u0420\u0430\u0434\u0438\u0443\u0441 \u043C\u0435\u043D\u044C\u0448\u0435, \u0443\u0440\u043E\u043D \u0432\u044B\u0448\u0435", { R: 2.6, mul: 1.35 }]]);
K("staff", "t_fire", 1, "\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0440", "proj", 2.7, 6, 12, "stfB", "fire", "#ff8a3a", "\u041B\u0435\u0442\u0438\u0442, \u0433\u043E\u0440\u0438\u0442, \u0432\u0437\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F.", { r: 0.5, v: 17, L: 20, boom: 2.6, wind: 0.4, look: "fire", st: { burn: 3 } }, [["\u0422\u0440\u0438 \u0438\u0441\u043A\u0440\u044B", "\u0422\u0440\u0438 \u0448\u0430\u0440\u0430 \u043F\u043E 45%", { n: 3, spread: 0.5, mul: 0.45 }], ["\u041B\u0451\u0434", "\u041D\u0435 \u0433\u043E\u0440\u0438\u0442, \u0430 \u0437\u0430\u043C\u043E\u0440\u0430\u0436\u0438\u0432\u0430\u0435\u0442", { look: "ice", c: "#9ae0ff", st: { root: 1.6 } }]]);
K("staff", "t_heal", 4, "\u0418\u0441\u0446\u0435\u043B\u044F\u044E\u0449\u0438\u0439 \u0441\u0432\u0435\u0442", "heal", 1.9, 10, 18, "castUp", "heal", "#8affb0", "\u041B\u0435\u0447\u0438\u0442 \u0432\u0430\u0441 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0440\u044F\u0434\u043E\u043C.", { r: 9 }, [["\u0420\u043E\u0434\u043D\u0438\u043A", "\u041B\u0435\u0447\u0438\u0442 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443, \u043D\u043E \u0434\u043E\u043B\u044C\u0448\u0435", { hot: 6, mul: 1.5 }], ["\u0421\u043F\u0430\u0441\u0435\u043D\u0438\u0435", "\u041E\u0434\u043D\u043E\u0433\u043E, \u0437\u0430\u0442\u043E \u0441\u0438\u043B\u044C\u043D\u043E", { one: 1, mul: 2 }]]);
K("staff", "t_chain", 8, "\u0426\u0435\u043F\u043D\u0430\u044F \u043C\u043E\u043B\u043D\u0438\u044F", "proj", 1.9, 9, 18, "stfC", "bolt", "#b8d8ff", "\u041F\u0440\u044B\u0433\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u0440\u0430\u0433\u0430\u043C\u0438.", { chain: 5, r: 0.5, v: 40, L: 16, look: "zap" }, [["\u0414\u0430\u043B\u044C\u0448\u0435", "\u0412\u043E\u0441\u0435\u043C\u044C \u043F\u0440\u044B\u0436\u043A\u043E\u0432", { chain: 8 }], ["\u0420\u0430\u0437\u0440\u044F\u0434", "\u041E\u0433\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430 0.8 \u0441", { st: { stun: 0.8 } }]]);
K("staff", "t_meteor", 14, "\u041C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0439 \u0434\u043E\u0436\u0434\u044C", "rain", 1.6, 24, 40, "castUp", "meteor", "#ffa04a", "\u0421\u0435\u043C\u044C \u043A\u0430\u043C\u043D\u0435\u0439 \u0441 \u043D\u0435\u0431\u0430.", { r: 2.4, R: 6, n: 7, dt: 0.3, D: 18, look: "meteor", st: { burn: 4 } }, [["\u041E\u0434\u043D\u0430 \u0433\u043B\u044B\u0431\u0430", "\u041E\u0434\u0438\u043D \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u043A\u0430\u043C\u0435\u043D\u044C", { n: 1, mul: 5.5, r: 5 }], ["\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0434\u043E\u0436\u0434\u044C", "\u0417\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u0432\u0441\u0435\u0445 \u0432\u043D\u0443\u0442\u0440\u0438", { look: "iceshard", st: { slow: 5 } }]]);
K("tome", "o_rune", 1, "\u0420\u0443\u043D\u043D\u0430\u044F \u043B\u043E\u0432\u0443\u0448\u043A\u0430", "zone", 0.9, 7, 12, "tomC", "rune", "#c8a0ff", "\u041A\u0440\u0443\u0433 \u0440\u0443\u043D \u0436\u0436\u0451\u0442 \u043A\u0430\u0436\u0434\u043E\u0433\u043E, \u043A\u0442\u043E \u0432\u043E\u0448\u0451\u043B.", { r: 2.8, dur: 5, dt: 0.6, D: 12 }, [["\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F", "\u0421\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u043A \u0446\u0435\u043D\u0442\u0440\u0443", { pull: 1 }], ["\u041F\u0435\u0447\u0430\u0442\u044C", "\u0414\u0435\u0440\u0436\u0438\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 2 \u0441", { st: { root: 2 } }]]);
K("tome", "o_orbit", 4, "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B", "orbit", 0.55, 16, 18, "tomB", "orbit", "#ffe8c0", "\u0417\u0430\u0433\u043E\u0432\u043E\u0440\u0451\u043D\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044B \u043A\u0440\u0443\u0436\u0430\u0442 \u0432\u043E\u043A\u0440\u0443\u0433.", { t: 9, r: 2.4, dt: 0.5 }, [["\u041A\u043D\u0438\u0433\u0430 \u043F\u043E\u0431\u043E\u043B\u044C\u0448\u0435", "\u0420\u0430\u0434\u0438\u0443\u0441 4 \u043C\u0435\u0442\u0440\u0430", { r: 4 }], ["\u0429\u0438\u0442 \u0438\u0437 \u0441\u043B\u043E\u0432", "\u0423\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221220%", { buff: { def: 0.2 } }]]);
K("tome", "o_drain", 8, "\u0427\u0442\u0435\u043D\u0438\u0435 \u0434\u0443\u0448\u0438", "beam", 0.8, 12, 20, "tomC", "drain", "#ff8ad0", "\u041B\u0443\u0447 \u0442\u044F\u043D\u0435\u0442 \u0436\u0438\u0437\u043D\u044C \u0432\u0440\u0430\u0433\u0430 \u043A \u0432\u0430\u043C.", { L: 12, w: 1, n: 5, dt: 0.3, leech: 0.5 }, [["\u0414\u043B\u044F \u0434\u0440\u0443\u0437\u0435\u0439", "\u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u044F \u2014 \u043A\u043E\u043C\u0430\u043D\u0434\u0435", { party: 1 }], ["\u0416\u0430\u0434\u043D\u043E\u0441\u0442\u044C", "\u0423\u0440\u043E\u043D +40%, \u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u043C\u0435\u043D\u044C\u0448\u0435", { mul: 1.4, leech: 0.25 }]]);
K("tome", "o_black", 14, "\u0427\u0451\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430", "zone", 1.5, 24, 34, "tomB", "hole", "#7a4ad8", "\u0414\u044B\u0440\u0430 \u0432\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0432\u0441\u0451 \u0436\u0438\u0432\u043E\u0435.", { r: 5, dur: 4, dt: 0.5, D: 14, pull: 1 }, [["\u0422\u043E\u0447\u043A\u0430", "\u0412 \u043A\u043E\u043D\u0446\u0435 \u0432\u0437\u0440\u044B\u0432", { endboom: 3 }], ["\u041C\u043D\u043E\u0433\u043E\u0442\u043E\u0447\u0438\u0435", "\u0422\u0440\u0438 \u043C\u0430\u043B\u044B\u0445 \u0434\u044B\u0440\u044B", { n: 3, r: 2.6, mul: 0.7 }]]);
K("scythe", "y_reap", 1, "\u0416\u0430\u0442\u0432\u0430", "strike", 2.4, 7, 9, "scy1", "scythe", "#9affb0", "\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u0432\u0437\u043C\u0430\u0445, \u0447\u0442\u043E \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0430\u043C \u0447\u0430\u0441\u0442\u044C \u0447\u0443\u0436\u043E\u0439 \u0436\u0438\u0437\u043D\u0438.", { rng: 3.7, arc: 3.6, kb: 3, leech: 0.25, wind: 0.2 }, [["\u0414\u043E \u043A\u043E\u0440\u043D\u044F", "+90% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0440\u0430\u0433\u0430\u043C \u043D\u0438\u0436\u0435 35% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { exec: 0.9 }], ["\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u043A\u0440\u0443\u0433", "\u0411\u044C\u0451\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u0441\u0435\u0431\u044F", { arc: 6.3, mul: 0.85 }]]);
K("scythe", "y_hook", 4, "\u041A\u0440\u044E\u043A", "cone", 1.5, 10, 11, "scy4", "sweep", "#8ae0c0", "\u041B\u0435\u0437\u0432\u0438\u0435 \u0446\u0435\u043F\u043B\u044F\u0435\u0442 \u0434\u0430\u043B\u044C\u043D\u0438\u0445 \u0438 \u0442\u0430\u0449\u0438\u0442 \u043A \u0432\u0430\u043C.", { L: 8, arc: 1.2, pull: 1, wind: 0.28, st: { slow: 3 } }, [["\u042F\u043A\u043E\u0440\u044C", "\u0414\u0435\u0440\u0436\u0438\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 2 \u0441", { st: { root: 2 } }], ["\u0420\u0432\u0430\u043D\u0430\u044F \u0440\u0430\u043D\u0430", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 6 \u0441", { st: { bleed: 6 } }]]);
K("scythe", "y_wheel", 8, "\u041A\u043E\u043B\u0435\u0441\u043E \u0441\u043C\u0435\u0440\u0442\u0438", "spin", 0.9, 15, 18, "spinTail", "whirl", "#7affc0", "\u041A\u043E\u0441\u0430 \u043A\u0440\u0443\u0436\u0438\u0442, \u0432\u044B \u0438\u0434\u0451\u0442\u0435 \u0441\u043A\u0432\u043E\u0437\u044C \u0442\u043E\u043B\u043F\u0443.", { r: 3.7, n: 6, dt: 0.24, kb: 2, leech: 0.08 }, [["\u0411\u0435\u0437 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438", "\u0414\u0435\u0441\u044F\u0442\u044C \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432", { n: 10, mul: 0.85 }], ["\u041B\u0451\u0433\u043A\u0438\u0439 \u0448\u0430\u0433", "\u041C\u043E\u0436\u043D\u043E \u0431\u0435\u0436\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435", { spd: 0.4 }]]);
K("scythe", "y_harvest", 14, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0443\u0440\u043E\u0436\u0430\u0439", "leap", 4.4, 23, 28, "leapSm", "moon", "#b48aff", "\u041F\u0440\u044B\u0436\u043E\u043A \u0438 \u043F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446 \u0434\u043E \u0437\u0435\u043C\u043B\u0438. \u0423\u043F\u0430\u0432\u0448\u0438\u0435 \u043B\u0435\u0447\u0430\u0442 \u0432\u0430\u0441.", { r: 4.2, D: 11, h: 4.5, kb: 6, leech: 0.3, st: { mark: 6 } }, [["\u041A\u0440\u043E\u0432\u0430\u0432\u0430\u044F \u043B\u0443\u043D\u0430", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 8 \u0441", { st: { bleed: 8 } }], ["\u0415\u0449\u0451 \u043E\u0434\u0438\u043D", "\u0415\u0441\u043B\u0438 \u0434\u043E\u0431\u044C\u0451\u0442 \u2014 \u043E\u0442\u043A\u0430\u0442 \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u0441\u044F", { reset: 1 }]]);
K("rapier", "r_lunge", 1, "\u0412\u044B\u043F\u0430\u0434", "dash", 2.3, 6, 8, "rap4", "spear", "#dff4ff", "\u0411\u0440\u043E\u0441\u043E\u043A \u0432\u043F\u0435\u0440\u0451\u0434 \u043D\u0430 \u043E\u0441\u0442\u0440\u0438\u0435.", { D: 7.5, w: 1.1, crit: 0.15 }, [["\u041F\u0440\u043E\u043D\u0437\u0438\u0442\u044C", "\u0412\u0441\u0435 \u043D\u0430 \u043F\u0443\u0442\u0438 \u043A\u0440\u043E\u0432\u043E\u0442\u043E\u0447\u0430\u0442", { st: { bleed: 5 } }], ["\u0422\u0443\u0448\u0435", "\u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430", { charges: 2, mul: 0.8 }]]);
K("rapier", "r_flurry", 4, "\u0420\u043E\u0441\u0441\u044B\u043F\u044C \u0443\u043A\u043E\u043B\u043E\u0432", "strike", 0.5, 10, 13, "rap1", "multi", "#e8f0ff", "\u0414\u0435\u0432\u044F\u0442\u044C \u0443\u043A\u043E\u043B\u043E\u0432 \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u0441 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u043C.", { rng: 3, arc: 1, n: 9, dt: 0.12, seq: ["rap1", "rap2"] }, [["\u0418\u0433\u043B\u0430", "\u041A\u0440\u0438\u0442\u044B \u0447\u0430\u0449\u0435 \u043D\u0430 25%", { crit: 0.25 }], ["\u041B\u0438\u0432\u0435\u043D\u044C", "\u0427\u0435\u0442\u044B\u0440\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0443\u043A\u043E\u043B\u043E\u0432", { n: 14, mul: 0.8 }]]);
K("rapier", "r_ripo", 8, "\u0420\u0438\u043F\u043E\u0441\u0442", "guard", 0, 11, 9, "guardR", "parry", "#fff0c0", "\u0421\u0435\u043A\u0443\u043D\u0434\u0443 \u043E\u0442\u0431\u0438\u0432\u0430\u0435\u0442\u0435 \u0432\u0441\u0451 \u0438 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442\u0435 \u0442\u0440\u043E\u0439\u043D\u044B\u043C \u0443\u0440\u043E\u043D\u043E\u043C.", { t: 1, k: 1, ret: 3 }, [["\u0422\u0435\u0440\u043F\u0435\u043D\u0438\u0435", "\u0414\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B", { t: 2, ret: 2 }], ["\u041F\u043E\u043A\u043B\u043E\u043D", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +25% \u043D\u0430 4 \u0441", { buff: { spd: 0.25 } }]]);
K("rapier", "r_star", 14, "\u0422\u043E\u0447\u043A\u0430", "strike", 5.6, 21, 26, "rap5", "dashcut", "#ffe8a0", "\u041E\u0434\u0438\u043D \u0443\u043A\u043E\u043B, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u043B\u043E\u0436\u0435\u043D\u043E \u0432\u0441\u0451.", { rng: 5, arc: 0.7, wind: 0.45, big: 1, crit: 0.5, kb: 4, lunge: 2.5, po: 50 }, [["\u0421\u043A\u0432\u043E\u0437\u044C", "\u0414\u043E\u0441\u0442\u0430\u0451\u0442 \u043D\u0430 \u0432\u043E\u0441\u0435\u043C\u044C \u043C\u0435\u0442\u0440\u043E\u0432", { rng: 8 }], ["\u0417\u0430\u043F\u044F\u0442\u0430\u044F", "\u041E\u0442\u043A\u0430\u0442 \u0432\u0434\u0432\u043E\u0435 \u043A\u043E\u0440\u043E\u0447\u0435, \u0443\u0440\u043E\u043D \u221230%", { cd: 0.5, mul: 0.7 }]]);
K("axes", "x_split", 1, "\u0420\u0430\u0441\u043A\u043E\u043B", "strike", 2.6, 7, 9, "axe4", "break", "#ffb080", "\u0414\u0432\u0430 \u0442\u043E\u043F\u043E\u0440\u0430 \u0440\u0430\u0437\u043E\u043C \u0441\u0432\u0435\u0440\u0445\u0443 \u0432\u043D\u0438\u0437.", { rng: 2.6, arc: 1.6, wind: 0.3, kb: 5, po: 40, st: { weak: 4 } }, [["\u041F\u043E \u0449\u0438\u0442\u0430\u043C", "\u0426\u0435\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 +15% \u0443\u0440\u043E\u043D\u0430 6 \u0441", { st: { mark: 6 } }], ["\u0429\u0435\u043F\u043A\u0438", "\u0411\u044C\u0451\u0442 \u0432\u0441\u0435\u0445 \u0432\u043E\u043A\u0440\u0443\u0433", { arc: 6.3 }]]);
K("axes", "x_throw", 4, "\u0411\u0440\u043E\u0441\u043E\u043A \u0442\u043E\u043F\u043E\u0440\u043E\u0432", "proj", 1.4, 9, 11, "throwOver", "fan", "#e0c8a8", "\u0414\u0432\u0430 \u0442\u043E\u043F\u043E\u0440\u0430 \u043B\u0435\u0442\u044F\u0442, \u0432\u0440\u0430\u0449\u0430\u044F\u0441\u044C.", { n: 2, spread: 0.22, r: 0.45, v: 19, L: 14, pierce: 1, look: "axe", once: 0, kb: 3 }, [["\u0427\u0435\u0442\u044B\u0440\u0435", "\u041E\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u044B\u0445 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442\u0441\u044F", { n: 4, spread: 0.6, mul: 0.7 }], ["\u041F\u043E \u043D\u043E\u0433\u0430\u043C", "\u0417\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442", { st: { slow: 4 } }]]);
K("axes", "x_fury", 8, "\u0411\u0435\u0448\u0435\u043D\u0441\u0442\u0432\u043E", "buff", 0, 24, 14, "rage", "rage", "#ff6a4a", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u0443\u0440\u043E\u043D +25%, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C +15%, \u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u043E\u0442 \u0443\u0434\u0430\u0440\u043E\u0432.", { t: 8, buff: { dmg: 0.25, spd: 0.15, leech: 0.06 } }, [["\u0411\u0435\u0440\u0441\u0435\u0440\u043A", "\u0423\u0440\u043E\u043D +40%, \u043D\u043E \u0437\u0430\u0449\u0438\u0442\u0430 \u043D\u0438\u0436\u0435", { buff: { dmg: 0.4, def: -0.15, leech: 0.06 } }], ["\u041A\u043B\u0438\u0447", "\u0418 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430", { party: 1, buff: { dmg: 0.15, spd: 0.1 } }]]);
K("axes", "x_storm", 14, "\u041C\u044F\u0441\u043E\u0440\u0443\u0431\u043A\u0430", "strike", 0.85, 20, 25, "axe3", "whirl", "#ff8a5a", "\u0412\u043E\u0441\u0435\u043C\u044C \u0443\u0434\u0430\u0440\u043E\u0432, \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0432\u0430\u0441 \u043D\u0435\u043B\u044C\u0437\u044F.", { rng: 3, arc: 4.2, n: 8, dt: 0.16, inv: 1, seq: ["axe1", "axe2", "axe3"] }, [["\u0414\u043E\u0441\u044B\u0442\u0430", "\u041B\u0435\u0447\u0438\u0442 \u043D\u0430 12% \u0443\u0440\u043E\u043D\u0430", { leech: 0.12 }], ["\u0414\u043E \u043A\u043E\u043D\u0446\u0430", "\u0414\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432", { n: 12, mul: 0.85 }]]);
K("fans", "v_gust", 1, "\u041F\u043E\u0440\u044B\u0432", "cone", 1.8, 6, 8, "fan4", "wind", "#c8f4ff", "\u0421\u0442\u0435\u043D\u0430 \u0432\u0435\u0442\u0440\u0430 \u0441\u0431\u0438\u0432\u0430\u0435\u0442 \u0438 \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442.", { L: 7, arc: 1.5, kb: 13, wind: 0.2 }, [["\u041B\u0435\u0437\u0432\u0438\u044F \u0432\u0435\u0442\u0440\u0430", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 5 \u0441", { st: { bleed: 5 } }], ["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440", "\u0417\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u043D\u0430 4 \u0441", { st: { slow: 4 } }]]);
K("fans", "v_dance", 4, "\u0422\u0430\u043D\u0435\u0446 \u043B\u0435\u043F\u0435\u0441\u0442\u043A\u043E\u0432", "aoe", 0.62, 11, 14, "fan3", "petal", "#ffb8e0", "\u041A\u0440\u0443\u0436\u0435\u043D\u0438\u0435, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043B\u0435\u0442\u044F\u0442 \u043B\u0435\u043F\u0435\u0441\u0442\u043A\u0438 \u0438 \u0432\u0440\u0430\u0433\u0438.", { r: 3.6, n: 6, dt: 0.16, kb: 1 }, [["\u0414\u043E\u043B\u0433\u0438\u0439 \u0442\u0430\u043D\u0435\u0446", "\u0414\u0435\u0441\u044F\u0442\u044C \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432", { n: 10, mul: 0.85 }], ["\u041B\u0451\u0433\u043A\u043E\u0441\u0442\u044C", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +30% \u043D\u0430 5 \u0441", { buff: { spd: 0.3 }, t: 5 }]]);
K("fans", "v_step", 8, "\u0428\u0430\u0433 \u043F\u043E \u0432\u0435\u0442\u0440\u0443", "dash", 1.5, 8, 10, "fan1", "hop", "#b8ffe8", "\u0420\u044B\u0432\u043E\u043A \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0440\u0430\u0433\u043E\u0432, \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0430\u043C \u043D\u0435\u0442.", { D: 8, w: 1.5, inv: 1 }, [["\u0422\u0443\u0434\u0430 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E", "\u0412\u0442\u043E\u0440\u043E\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0437\u0430\u0434", { back: 1 }], ["\u0414\u0432\u0430\u0436\u0434\u044B", "\u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430", { charges: 2 }]]);
K("fans", "v_storm", 14, "\u0413\u043B\u0430\u0437 \u0431\u0443\u0440\u0438", "zone", 1, 22, 30, "castUp", "storm", "#a8e8ff", "\u0421\u043C\u0435\u0440\u0447 \u0445\u043E\u0434\u0438\u0442 \u0442\u0430\u043C, \u043A\u0443\u0434\u0430 \u0432\u044B \u043C\u0430\u0445\u043D\u0443\u043B\u0438.", { r: 4, dur: 5, dt: 0.45, D: 14, pull: 1, look: "wind" }, [["\u0413\u0440\u043E\u0437\u043E\u0432\u043E\u0439", "\u041E\u0433\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430 0.6 \u0441", { st: { stun: 0.6 } }], ["\u0428\u0438\u0440\u043E\u043A\u0438\u0439", "\u0420\u0430\u0434\u0438\u0443\u0441 6 \u043C\u0435\u0442\u0440\u043E\u0432", { r: 6, mul: 0.85 }]]);
K("chakram", "h_ring", 1, "\u0411\u043E\u043B\u044C\u0448\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E", "proj", 2.2, 6, 9, "chk3", "orbit", "#ffd890", "\u0422\u044F\u0436\u0451\u043B\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u043B\u0435\u0442\u0438\u0442 \u043D\u0430\u0441\u043A\u0432\u043E\u0437\u044C.", { r: 0.8, v: 18, L: 18, pierce: 1, kb: 3, wind: 0.3, look: "disc" }, [["\u041F\u0438\u043B\u0430", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 5 \u0441", { st: { bleed: 5 } }], ["\u0422\u0440\u0438 \u043A\u043E\u043B\u044C\u0446\u0430", "\u0412\u0435\u0435\u0440\u043E\u043C, \u043F\u043E 50%", { n: 3, spread: 0.6, mul: 0.5 }]]);
K("chakram", "h_orbit", 4, "\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438", "orbit", 0.5, 15, 14, "castUp", "orbit", "#ffe8b0", "\u041A\u043E\u043B\u044C\u0446\u0430 \u043A\u0440\u0443\u0436\u0430\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u0438 \u0440\u0435\u0436\u0443\u0442 \u043F\u043E\u0434\u043E\u0448\u0435\u0434\u0448\u0438\u0445.", { t: 9, r: 2.6, dt: 0.45, look: "disc" }, [["\u0428\u0438\u0440\u0435", "\u0420\u0430\u0434\u0438\u0443\u0441 4 \u043C\u0435\u0442\u0440\u0430", { r: 4 }], ["\u0421\u0442\u0440\u0430\u0436", "\u0423\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221220%", { buff: { def: 0.2 } }]]);
K("chakram", "h_back", 8, "\u0421\u043A\u0430\u0447\u043E\u043A", "dash", 1.5, 9, 10, "dodgeB", "hop", "#ffe0c0", "\u041D\u0430\u0437\u0430\u0434 \u2014 \u0438 \u043A\u043E\u043B\u044C\u0446\u043E \u0432\u043F\u0435\u0440\u0451\u0434.", { D: -6, shot: 1, w: 1.2 }, [["\u0420\u0430\u0437\u0431\u0435\u0433", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +25% \u043D\u0430 4 \u0441", { buff: { spd: 0.25 }, t: 4 }], ["\u041A\u0430\u043F\u043A\u0430\u043D", "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043B\u043E\u0432\u0443\u0448\u043A\u0443", { trap: 1 }]]);
K("chakram", "h_sun", 14, "\u0414\u0432\u0430 \u0441\u043E\u043B\u043D\u0446\u0430", "rain", 1.2, 21, 27, "castUp", "star", "#ffb04a", "\u041A\u043E\u043B\u044C\u0446\u0430 \u043F\u0430\u0434\u0430\u044E\u0442 \u0441 \u043D\u0435\u0431\u0430, \u0440\u0430\u0441\u043A\u0430\u043B\u0451\u043D\u043D\u044B\u0435 \u0434\u043E\u0431\u0435\u043B\u0430.", { r: 1.9, R: 5.5, n: 9, dt: 0.16, D: 17, look: "disc", st: { burn: 4 } }, [["\u0417\u0430\u0442\u043C\u0435\u043D\u0438\u0435", "\u0417\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u0432\u043C\u0435\u0441\u0442\u043E \u043E\u0433\u043D\u044F", { st: { slow: 5 } }], ["\u041E\u0434\u043D\u043E \u0441\u043E\u043B\u043D\u0446\u0435", "\u041E\u0434\u043D\u043E, \u043D\u043E \u043E\u0433\u0440\u043E\u043C\u043D\u043E\u0435", { n: 1, mul: 6, r: 5 }]]);
K("*", "a_roll", 1, "\u041F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0434\u044B\u0445\u0430\u043D\u0438\u044F", "heal", 0.9, 30, 0, "stretch", "breath", "#c8ffd0", "\u0412\u044B\u0434\u043E\u0445\u043D\u0443\u0442\u044C \u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u044C 18% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", { self: 1, pct: 0.18 }, [["\u0413\u043B\u0443\u0431\u0436\u0435", "28% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { pct: 0.28 }], ["\u041D\u0430 \u0431\u0435\u0433\u0443", "\u041D\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442, +20% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438", { buff: { spd: 0.2 }, t: 4 }]]);
K("*", "a_shout", 6, "\u0411\u043E\u0435\u0432\u043E\u0439 \u043A\u043B\u0438\u0447", "buff", 0, 28, 14, "cheer", "shout", "#ffd08a", "\u041A\u043E\u043C\u0430\u043D\u0434\u0435 +12% \u0443\u0440\u043E\u043D\u0430 \u043D\u0430 10 \u0441\u0435\u043A\u0443\u043D\u0434.", { t: 10, party: 1, buff: { dmg: 0.12 } }, [["\u041D\u0430\u0441\u043C\u0435\u0448\u043A\u0430", "\u0412\u0440\u0430\u0433\u0438 \u0440\u044F\u0434\u043E\u043C \u0431\u0440\u043E\u0441\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0432\u0430\u0441", { taunt: 1, buff: { def: 0.15 } }], ["\u041A\u0443\u0440\u0430\u0436", "\u0418 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C +10%", { buff: { dmg: 0.1, spd: 0.1 } }]]);
K("*", "a_portal", 20, "\u041C\u0430\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B", "blink", 0, 12, 20, "castFwd", "portal", "#8ab8ff", "\u0428\u0430\u0433 \u043D\u0430 \u0434\u0435\u0432\u044F\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432 \u0432\u043F\u0435\u0440\u0451\u0434.", { D: 9 }, [["\u0414\u0430\u043B\u0435\u043A\u043E", "\u0427\u0435\u0442\u044B\u0440\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432", { D: 14 }], ["\u0412\u0434\u0432\u043E\u0451\u043C", "\u0421\u0431\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0435", { boom: 3, mul2: 1.6 }]]);
var CLASSES = {};
var C = (id, n, d, f, b, minus, sk, u) => {
  CLASSES[id] = { id, n, d, f, b, minus, sk, u };
};
var cs = (id, n, ty, mul, cd, mp, an, ic, c, d, p, v) => {
  K("class", id, 10, n, ty, mul, cd, mp, an, ic, c, d, p, v);
  return id;
};
C("street", "\u0423\u043B\u0438\u0447\u043D\u044B\u0439 \u0431\u043E\u0435\u0446", "\u0414\u043B\u044F \u0442\u0435\u0445, \u043A\u0442\u043E \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u0436\u0435\u0441\u0442\u043E\u043A\u0438\u0439 \u0440\u0443\u043A\u043E\u043F\u0430\u0448\u043D\u044B\u0439 \u0431\u043E\u0439. \u0421\u0442\u0430\u0432\u043A\u0430 \u043D\u0430 \u0441\u0438\u043B\u0443 \u0438 \u0436\u0438\u0432\u0443\u0447\u0435\u0441\u0442\u044C.", (m) => m.w.fist * 3 + m.melee, { dmg: 0.12, hp: 0.12 }, { mp: -0.1 }, cs("c_street", "\u041F\u043E\u0434\u0432\u043E\u0440\u043E\u0442\u043D\u044F", "strike", 0.9, 18, 18, "bigPunch", "fist", "#ffb070", "\u0428\u0435\u0441\u0442\u044C \u0433\u0440\u044F\u0437\u043D\u044B\u0445 \u0443\u0434\u0430\u0440\u043E\u0432 \u043F\u043E\u0434\u0440\u044F\u0434, \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043E\u0433\u043B\u0443\u0448\u0430\u0435\u0442.", { rng: 2.4, arc: 1.4, n: 6, dt: 0.18, seq: ["jab", "hook", "kick", "cross", "hook", "upper"], st: { stun: 1.2 } }));
C("monk", "\u041C\u043E\u043D\u0430\u0445", "\u0412\u0441\u0435\u0445 \u043C\u043E\u043D\u0430\u0445\u043E\u0432 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u043E\u0434\u043D\u043E \u2014 \u0432\u043B\u0430\u0441\u0442\u044C \u043D\u0430\u0434 \u044D\u043D\u0435\u0440\u0433\u0438\u0435\u0439, \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0432 \u0442\u0435\u043B\u0435.", (m) => m.w.fist * 2 + m.dodge * 1.4 + m.heal * 0.5, { spd: 0.08, crit: 0.06, mp: 0.15 }, { hp: -0.06 }, cs("c_monk", "\u041F\u043E\u0442\u043E\u043A \u0446\u0438", "buff", 0, 26, 16, "castUp", "chi", "#8fe0ff", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, \u043A\u0440\u0438\u0442\u044B, \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u043D\u0438\u0435 \u0436\u0438\u0437\u043D\u0438.", { t: 8, buff: { spd: 0.15, crit: 0.15, leech: 0.08 } }));
C("duo", "\u0414\u0443\u043E \u043F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0435\u0446", "\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0438\u043B\u044C\u043D\u044B \u0432\u0434\u0432\u043E\u0451\u043C, \u0447\u0442\u043E \u043F\u043E\u043B\u043D\u043E\u0446\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0438\u043C \u043D\u0435 \u043D\u0443\u0436\u043D\u0430.", (m) => m.duo * 4, { dmg: 0.06, hp: 0.06, duo: 0.22 }, { party: -0.15 }, cs("c_duo", "\u041F\u043B\u0435\u0447\u043E\u043C \u043A \u043F\u043B\u0435\u0447\u0443", "buff", 0, 30, 18, "cheer", "duo", "#ffd070", "\u0412\u044B \u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A: +25% \u0443\u0440\u043E\u043D\u0430 \u0438 \u0437\u0430\u0449\u0438\u0442\u044B \u043D\u0430 10 \u0441.", { t: 10, near: 1, buff: { dmg: 0.25, def: 0.15 } }));
C("berserk", "\u0411\u0435\u0440\u0441\u0435\u0440\u043A\u0435\u0440-\u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0430", "\u041F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0440\u0438\u0441\u043A \u0438 \u0431\u043B\u0438\u0437\u043E\u0441\u0442\u044C \u043A \u0441\u043C\u0435\u0440\u0442\u0438 \u0432 \u043F\u0440\u0435\u0438\u043C\u0443\u0449\u0435\u0441\u0442\u0432\u043E.", (m) => m.solo * 1.6 + m.low * 3, { rage: 0.5 }, { def: -0.12, party: -0.1 }, cs("c_berserk", "\u041D\u0430 \u043A\u0440\u0430\u044E", "buff", 0, 28, 0, "rage", "rage", "#ff5a4a", "\u041E\u0442\u0434\u0430\u0442\u044C \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0437\u0430 +45% \u0443\u0440\u043E\u043D\u0430 \u043D\u0430 9 \u0441.", { t: 9, cost: 0.25, buff: { dmg: 0.45, spd: 0.08 } }));
C("warden", "\u0421\u0442\u0440\u0430\u0436 \u0432\u043E\u0440\u043E\u0442", "\u0421\u0442\u043E\u0438\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0434\u0440\u0443\u0433\u0438\u0435 \u043E\u0442\u0441\u0442\u0443\u043F\u0430\u044E\u0442.", (m) => m.w.sword * 2.4 + m.tank * 2.2, { def: 0.16, hp: 0.16 }, { spd: -0.05 }, cs("c_warden", "\u041D\u0438 \u0448\u0430\u0433\u0443 \u043D\u0430\u0437\u0430\u0434", "guard", 0, 26, 16, "guardS", "wall", "#c8d8f0", "\u041F\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C, \u0432\u0440\u0430\u0433\u0438 \u0431\u044C\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0441.", { t: 5, k: 0.9, taunt: 1 }));
C("blade", "\u041C\u0430\u0441\u0442\u0435\u0440 \u043A\u043B\u0438\u043D\u043A\u0430", "\u041C\u0435\u0447 \u2014 \u043D\u0435 \u043E\u0440\u0443\u0436\u0438\u0435, \u0430 \u043F\u043E\u0447\u0435\u0440\u043A.", (m) => m.w.sword * 1.6 + m.w.katana * 2.4 + m.crit, { dmg: 0.1, crit: 0.07 }, { mp: -0.08 }, cs("c_blade", "\u0421\u0435\u043C\u044C \u0440\u043E\u0441\u0447\u0435\u0440\u043A\u043E\u0432", "dash", 1.1, 20, 22, "kat1", "dashcut", "#dff0ff", "\u0421\u0435\u043C\u044C \u0440\u044B\u0432\u043A\u043E\u0432 \u043C\u0435\u0436\u0434\u0443 \u0432\u0440\u0430\u0433\u0430\u043C\u0438.", { D: 6, w: 1.6, n: 7, dt: 0.16, jump: 1, inv: 1 }));
C("crusher", "\u041A\u0440\u0443\u0448\u0438\u0442\u0435\u043B\u044C", "\u0414\u0443\u043C\u0430\u0435\u0442 \u0442\u043E\u0436\u0435 \u043C\u043E\u043B\u043E\u0442\u043E\u043C.", (m) => m.w.hammer * 2.6 + m.w.great * 2.2, { dmg: 0.16, stun: 0.08 }, { spd: -0.04 }, cs("c_crusher", "\u041E\u0431\u0432\u0430\u043B", "aoe", 3.6, 22, 24, "ham3", "quake", "#d8b080", "\u0423\u0434\u0430\u0440, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0437\u0432\u0435\u043D\u044F\u0442 \u043E\u043A\u043D\u0430 \u0432 \u041D\u0438\u0440\u043C\u0430\u0442\u0435.", { r: 6, wind: 0.55, kb: 12, st: { stun: 1.5 } }));
C("hunter", "\u0421\u043B\u0435\u0434\u043E\u043F\u044B\u0442", "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0442\u0440\u0435\u043B\u0430, \u043F\u043E\u0442\u043E\u043C \u0432\u043E\u043F\u0440\u043E\u0441\u044B.", (m) => m.w.bow * 3 + m.dist * 0.6, { dmg: 0.1, crit: 0.06, spd: 0.04 }, { def: -0.08 }, cs("c_hunter", "\u041C\u0435\u0442\u043A\u0430 \u043E\u0445\u043E\u0442\u043D\u0438\u043A\u0430", "proj", 3.2, 16, 18, "bowS", "target", "#c8f0a0", "\u041F\u043E\u043C\u0435\u0447\u0435\u043D\u043D\u0430\u044F \u0446\u0435\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043E\u0442 \u0432\u0441\u0435\u0445 +20% \u0443\u0440\u043E\u043D\u0430.", { r: 0.4, v: 40, L: 26, wind: 0.4, look: "arrow", st: { mark: 10 } }));
C("elem", "\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0441\u0442\u0438\u0445\u0438\u0439", "\u041E\u0433\u043E\u043D\u044C, \u043B\u0451\u0434 \u0438 \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u0443\u043F\u0440\u044F\u043C\u0441\u0442\u0432\u0430.", (m) => m.w.staff * 2.6 + m.w.tome, { mag: 0.16, mp: 0.1 }, { hp: -0.08 }, cs("c_elem", "\u0411\u0443\u0440\u044F \u0441\u0442\u0438\u0445\u0438\u0439", "zone", 1.05, 24, 34, "castUp", "storm", "#9ad0ff", "\u0428\u0442\u043E\u0440\u043C \u0438\u0437 \u043E\u0433\u043D\u044F \u0438 \u043C\u043E\u043B\u043D\u0438\u0439 \u043D\u0430\u0434 \u0432\u0440\u0430\u0433\u0430\u043C\u0438.", { r: 6, dur: 6, dt: 0.5, D: 15, st: { slow: 1 } }));
C("scribe", "\u0420\u0443\u043D\u043E\u043F\u0438\u0441\u0435\u0446", "\u041C\u0438\u0440 \u2014 \u0442\u0435\u043A\u0441\u0442. \u041F\u0440\u0430\u0432\u043A\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u044B.", (m) => m.w.tome * 3 + m.w.staff * 0.6, { mag: 0.1, cdr: 0.1 }, { def: -0.05 }, cs("c_scribe", "\u041F\u0435\u0440\u0435\u043F\u0438\u0441\u0430\u0442\u044C", "aoe", 2.6, 24, 28, "tomB", "rune", "#c8a0ff", "\u0421\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u043E\u0442\u043A\u0430\u0442\u044B \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u043D\u0430\u0432\u044B\u043A\u043E\u0432 \u0438 \u0431\u044C\u0451\u0442 \u0432\u043E\u043A\u0440\u0443\u0433.", { r: 5, resetAll: 1 }));
C("healer", "\u0425\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u0436\u0438\u0437\u043D\u0438", "\u041F\u043E\u043A\u0430 \u043E\u043D \u0436\u0438\u0432, \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0431\u0435\u0441\u0441\u043C\u0435\u0440\u0442\u043D\u0430.", (m) => m.heal * 5 + m.w.staff * 0.8, { heal: 0.3, mp: 0.15 }, { dmg: -0.1 }, cs("c_healer", "\u0412\u0442\u043E\u0440\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435", "heal", 4, 40, 40, "castUp", "heal", "#8affb0", "\u041F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u0430\u0432\u0448\u0438\u0445 \u0440\u044F\u0434\u043E\u043C \u0438 \u043B\u0435\u0447\u0438\u0442 \u0432\u0441\u0435\u0445.", { r: 11, revive: 1 }));
C("shadow", "\u0425\u043E\u0434\u044F\u0449\u0438\u0439 \u0432 \u0442\u0435\u043D\u044F\u0445", "\u0415\u0433\u043E \u0437\u0430\u043C\u0435\u0447\u0430\u044E\u0442, \u043A\u043E\u0433\u0434\u0430 \u0443\u0436\u0435 \u043F\u043E\u0437\u0434\u043D\u043E.", (m) => m.w.daggers * 2.8 + m.back * 2, { crit: 0.1, spd: 0.06 }, { hp: -0.1 }, cs("c_shadow", "\u0428\u0430\u0433 \u0432\u043E \u0442\u044C\u043C\u0443", "blink", 4.2, 18, 20, "dag4", "back", "#a890e0", "\u041A \u0441\u0430\u043C\u043E\u043C\u0443 \u0441\u043B\u0430\u0431\u043E\u043C\u0443 \u0432\u0440\u0430\u0433\u0443 \u0440\u044F\u0434\u043E\u043C \u2014 \u0438 \u0443\u0434\u0430\u0440.", { D: 14, behind: 1, weakest: 1, rng: 2.6, exec: 0.6 }));
C("lancer", "\u0414\u0440\u0430\u0433\u0443\u043D", "\u0411\u043E\u043B\u044C\u0448\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0431\u043E\u044F \u043F\u0440\u043E\u0432\u043E\u0434\u0438\u0442 \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435.", (m) => m.w.spear * 3, { dmg: 0.1, spd: 0.05 }, { mp: -0.05 }, cs("c_lancer", "\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u0435\u0442\u0440\u0430", "leap", 2.2, 14, 18, "leapSm", "leap", "#a8e0ff", "\u0422\u0440\u0438 \u043F\u0440\u044B\u0436\u043A\u0430 \u043F\u043E\u0434\u0440\u044F\u0434.", { r: 3, D: 13, h: 5, charges: 3, inv: 1 }));
C("hero", "\u0418\u0441\u043A\u0430\u0442\u0435\u043B\u044C \u043F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439", "\u0411\u0435\u0440\u0451\u0442\u0441\u044F \u0437\u0430 \u043B\u044E\u0431\u043E\u0435 \u0434\u0435\u043B\u043E \u0438 \u0434\u043E\u0432\u043E\u0434\u0438\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430.", (m) => m.quest * 1.8 + 0.35, { xp: 0.1, dmg: 0.05, hp: 0.05, coin: 0.15 }, {}, cs("c_hero", "\u0412\u0434\u043E\u0445\u043D\u043E\u0432\u0435\u043D\u0438\u0435", "buff", 0, 30, 14, "cheer", "star", "#ffe08a", "\u041A\u043E\u043C\u0430\u043D\u0434\u0435: +8% \u043A\u043E \u0432\u0441\u0435\u043C\u0443 \u043D\u0430 15 \u0441.", { t: 15, party: 1, buff: { dmg: 0.08, def: 0.08, spd: 0.08, crit: 0.08 } }));
C("dungeon", "\u041F\u043E\u043A\u043E\u0440\u0438\u0442\u0435\u043B\u044C \u0433\u043B\u0443\u0431\u0438\u043D", "\u0412 \u043F\u043E\u0434\u0437\u0435\u043C\u0435\u043B\u044C\u044F\u0445 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0441\u0435\u0431\u044F \u043A\u0430\u043A \u0434\u043E\u043C\u0430. \u0414\u043E\u043C\u0430 \u2014 \u043A\u0430\u043A \u0432 \u043F\u043E\u0434\u0437\u0435\u043C\u0435\u043B\u044C\u0435.", (m) => m.inst * 3.4, { inst: 0.15, hp: 0.06 }, {}, cs("c_dungeon", "\u0417\u043D\u0430\u044E \u044D\u0442\u043E\u0442 \u043A\u043E\u0440\u0438\u0434\u043E\u0440", "buff", 0, 26, 14, "cheer", "door", "#d8c0ff", "\u041A\u043E\u043C\u0430\u043D\u0434\u0435 +18% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0431\u043E\u0441\u0441\u0430\u043C \u043D\u0430 12 \u0441.", { t: 12, party: 1, buff: { boss: 0.18 } }));
C("duelist", "\u0414\u0443\u044D\u043B\u044F\u043D\u0442 \u0410\u0440\u0435\u043D\u044B", "\u0421\u043C\u043E\u0442\u0440\u0438\u0442 \u0432 \u0433\u043B\u0430\u0437\u0430, \u0430 \u043D\u0435 \u043F\u043E\u0434 \u043D\u043E\u0433\u0438.", (m) => m.pvp * 4, { pvp: 0.1, crit: 0.05, spd: 0.04 }, {}, cs("c_duelist", "\u0412\u044B\u0437\u043E\u0432", "dash", 2.8, 14, 14, "dashPunch", "duel", "#ffb0a0", "\u0420\u044B\u0432\u043E\u043A \u043A \u0446\u0435\u043B\u0438; \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0435\u0451 \u0443\u0434\u0430\u0440 \u043F\u043E \u0432\u0430\u043C \u2014 \u0432\u0434\u0432\u043E\u0435 \u0441\u043B\u0430\u0431\u0435\u0435.", { D: 9, w: 1.6, st: { weak: 4 } }));
C("genius", "\u0413\u0435\u043D\u0438\u0439 \u0430\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u0438", "\u041B\u0438\u0448\u044C \u0441\u0430\u043C\u044B\u043C \u0442\u0430\u043B\u0430\u043D\u0442\u043B\u0438\u0432\u044B\u043C \u043E\u0442\u043A\u0440\u044B\u0442 \u044D\u0442\u043E\u0442 \u043F\u0443\u0442\u044C. \u041F\u043E\u0447\u0442\u0438 \u043B\u044E\u0431\u0430\u044F \u0443\u0432\u0438\u0434\u0435\u043D\u043D\u0430\u044F \u0430\u0442\u0430\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.", (m) => m.dodge > 0.5 && m.solo > 0.5 && m.w.fist > 0.6 && m.kinds >= 9 ? 9 : 0, { counter: 0.75, spd: 0.15, crit: 0.1 }, { hp: -0.2, def: -0.2 }, cs("c_genius", "\u0410\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u044F", "copy", 1.5, 0, 0, "castFwd", "adapt", "#c8a8ff", "\u0423\u0432\u0438\u0434\u0435\u043B\u0438 \u043F\u0440\u0438\u0451\u043C \u0432\u0440\u0430\u0433\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u2014 \u043D\u0430\u0436\u043C\u0438\u0442\u0435, \u043F\u043E\u043A\u0430 \u043A\u043D\u043E\u043F\u043A\u0430 \u0433\u043E\u0440\u0438\u0442, \u0438 \u043E\u043D \u0432\u0430\u0448. \u041F\u043E\u0442\u043E\u043C \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0435\u043C\u044F \u0438 \u0434\u0430\u0451\u0442 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0434\u0438\u043D \u0438\u0437 \u0442\u0440\u0451\u0445.", {}), 1);
C("shieldw", "\u0412\u043E\u0438\u043D \u0449\u0438\u0442\u0430", "\u0429\u0438\u0442 \u2014 \u0442\u043E\u0436\u0435 \u043E\u0440\u0443\u0436\u0438\u0435. \u041F\u0440\u043E\u0441\u0442\u043E \u0447\u0435\u0441\u0442\u043D\u0435\u0435.", (m) => m.w.sword > 0.5 && m.tank > 0.5 && m.duo + m.party > 0.4 ? 8 : 0, { spd: 0.1, stun: 0.12 }, { def: -0.08, hp: -0.08 }, cs("c_shieldw", "\u0417\u043E\u043D\u0430 \u0442\u0430\u043D\u043A\u0430", "zone", 0, 90, 40, "shieldOver", "circle", "#ffd070", "\u041A\u0440\u0443\u0433 \u043D\u0430 15 \u0441: \u0432\u0430\u043C \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 +50% \u043A\u043E \u0432\u0441\u0435\u043C\u0443. \u0412\u0440\u0430\u0433\u0430\u043C \u043D\u0435 \u0432\u044B\u0439\u0442\u0438.", { r: 7, dur: 15, buff: { dmg: 0.5, def: 0.3, spd: 0.15 }, cage: 1 }), 1);
C("apostle", "\u0410\u043F\u043E\u0441\u0442\u043E\u043B \u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0441\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u0430\u0434\u0430\u043D\u0438\u044F", "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0431\u043E\u043B\u044C, \u043D\u0430\u043A\u043E\u043F\u0438\u0442\u044C \u0435\u0451 \u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043C\u043D\u043E\u0433\u043E\u043A\u0440\u0430\u0442\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435.", (m) => m.pain > 0.9 ? 8.5 + m.deaths * 0.1 : 0, { hp: 0.35, thorn: 0.15 }, { healin: -0.4, crit: -0.05, spd: -0.08 }, cs("c_apostle", "\u0412\u0435\u0441\u044B \u0441\u0442\u0440\u0430\u0434\u0430\u043D\u0438\u044F", "aoe", 0, 16, 0, "castUp", "scales", "#c83a5a", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u0443\u044E \u0431\u043E\u043B\u044C \u0432\u0441\u0435\u043C \u0432\u043E\u043A\u0440\u0443\u0433.", { r: 7, pain: 1.4 }), 1);
C("pacifist", "\u0421\u0442\u0440\u0430\u043D\u043D\u0438\u043A \u0431\u0435\u0437 \u043A\u0440\u043E\u0432\u0438", "\u0414\u043E\u0448\u0451\u043B \u0434\u043E \u0434\u0435\u0441\u044F\u0442\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F, \u043F\u043E\u0447\u0442\u0438 \u043D\u0438\u043A\u043E\u0433\u043E \u043D\u0435 \u0442\u0440\u043E\u043D\u0443\u0432.", (m) => m.kills < 30 ? 12 : 0, { spd: 0.15, xp: 0.2, coin: 0.3, heal: 0.2 }, { dmg: -0.25 }, cs("c_pacifist", "\u0414\u0430\u0432\u0430\u0439\u0442\u0435 \u043F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043C", "zone", 0, 24, 20, "offerHand", "dove", "#f4f0ff", "\u0421\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0432\u0440\u0430\u0433\u0438 \u0440\u044F\u0434\u043E\u043C \u043D\u0435 \u043C\u043E\u0433\u0443\u0442 \u043D\u0430\u043F\u0430\u0441\u0442\u044C.", { r: 7, dur: 7, peace: 1 }), 1);
C("merchantc", "\u0422\u043E\u0440\u0433\u043E\u0432\u044B\u0439 \u043C\u0430\u0433\u043D\u0430\u0442", "\u0421\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u043E\u043C. \u041A\u043E\u0448\u0435\u043B\u0451\u043A \u0442\u044F\u0436\u0451\u043B\u044B\u0439.", (m) => m.trade > 25 ? 8 : 0, { coin: 0.5, price: 0.15, luck: 0.1 }, { dmg: -0.05 }, cs("c_merchant", "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0434\u043E\u0436\u0434\u044C", "rain", 1.5, 18, 0, "castUp", "coin", "#ffd84a", "\u0411\u0440\u043E\u0441\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442\u044B: \u0443\u0440\u043E\u043D \u0440\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u0438\u0439. \u0422\u0440\u0430\u0442\u0438\u0442 20 \u043C\u0435\u0434\u044F\u043A\u043E\u0432.", { r: 2, R: 5, n: 8, dt: 0.15, D: 14, look: "coin", gold: 20 }), 1);
C("necrop", "\u0421\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A \u043C\u0451\u0440\u0442\u0432\u044B\u0445", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0447\u0430\u0441\u0442\u043E \u0431\u044B\u0432\u0430\u043B \u043D\u0430 \u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u0438 \u0437\u0430\u0432\u0451\u043B \u0442\u0430\u043C \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0445.", (m) => m.deaths >= 12 ? 8 : 0, { mag: 0.1, hp: 0.1, revive: 1 }, { healin: -0.2 }, cs("c_necro", "\u0421\u0442\u0430\u0440\u044B\u0435 \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0435", "orbit", 0.9, 24, 26, "castUp", "skull", "#8aff9a", "\u0414\u0432\u0430 \u0434\u0443\u0445\u0430 \u0441\u0440\u0430\u0436\u0430\u044E\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u0430\u043C\u0438 14 \u0441.", { t: 14, r: 5, dt: 0.8, look: "ghost" }), 1);
C("night", "\u0414\u0438\u0442\u044F \u043D\u043E\u0447\u0438", "\u0414\u043D\u0451\u043C \u0441\u043F\u0438\u0442, \u043D\u043E\u0447\u044C\u044E \u0436\u0438\u0432\u0451\u0442.", (m) => m.night > 0.75 ? 7.5 : 0, { nightb: 0.25, spd: 0.06 }, { dayb: -0.06 }, cs("c_night", "\u0417\u0430\u0442\u043C\u0435\u043D\u0438\u0435", "zone", 0.9, 30, 30, "castUp", "moon", "#5a5ad8", "\u0412\u043E\u043A\u0440\u0443\u0433 \u043D\u0430\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u043D\u043E\u0447\u044C: \u0432\u0440\u0430\u0433\u0438 \u0441\u043B\u0430\u0431\u0435\u044E\u0442 \u0438 \u0441\u043B\u0435\u043F\u043D\u0443\u0442.", { r: 8, dur: 8, dt: 0.8, st: { weak: 2, slow: 1 } }), 1);
C("marathon", "\u0421\u043A\u043E\u0440\u043E\u0445\u043E\u0434 \u0410\u0440\u043A\u0430\u043D\u0443\u043C\u0430", "\u041F\u0440\u043E\u0431\u0435\u0436\u0430\u043B \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u0438\u043D\u043E\u0439 \u0433\u043E\u043D\u0435\u0446 \u0437\u0430 \u0436\u0438\u0437\u043D\u044C.", (m) => m.run > 16 ? 7.5 : 0, { spd: 0.22, stam: 40 }, { def: -0.08 }, cs("c_run", "\u0414\u043E\u0433\u043E\u043D\u0438", "dash", 2.4, 7, 10, "dashPunch", "wind", "#a8ffe0", "\u0420\u044B\u0432\u043E\u043A \u043D\u0430 14 \u043C\u0435\u0442\u0440\u043E\u0432 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0440\u0430\u0433\u043E\u0432.", { D: 14, w: 1.8 }), 1);
C("talker", "\u0414\u0443\u0448\u0430 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438", "\u0417\u0430\u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u0434\u043E \u0441\u043C\u0435\u0440\u0442\u0438. \u0418\u043D\u043E\u0433\u0434\u0430 \u0431\u0443\u043A\u0432\u0430\u043B\u044C\u043D\u043E.", (m) => m.chat > 60 && m.party > 0.4 ? 7.5 : 0, { pbuff: 0.5, cha: 20 }, {}, cs("c_talk", "\u0422\u043E\u0441\u0442!", "buff", 0, 34, 10, "cheer", "mug", "#ffc86a", "\u041A\u043E\u043C\u0430\u043D\u0434\u0435: \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0438 +12% \u0443\u0440\u043E\u043D\u0430 \u043D\u0430 14 \u0441.", { t: 14, party: 1, buff: { dmg: 0.12, regen: 0.02 } }), 1);
C("poly", "\u041C\u0430\u0441\u0442\u0435\u0440 \u043D\u0430 \u0432\u0441\u0435 \u0440\u0443\u043A\u0438", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u043D\u043E\u0432\u043E\u0435 \u043E\u0440\u0443\u0436\u0438\u0435.", (m) => m.poly >= 6 ? 8 : 0, { dmg: 0.08, cdr: 0.15, any: 1 }, {}, cs("c_poly", "\u0412\u0435\u0441\u044C \u0430\u0440\u0441\u0435\u043D\u0430\u043B", "rain", 0.9, 20, 24, "castUp", "arsenal", "#ffe0ff", "\u0414\u0435\u0441\u044F\u0442\u044C \u0440\u0430\u0437\u043D\u044B\u0445 \u043A\u043B\u0438\u043D\u043A\u043E\u0432 \u043F\u0430\u0434\u0430\u044E\u0442 \u043D\u0430 \u0432\u0440\u0430\u0433\u043E\u0432.", { r: 1.7, R: 5, n: 12, dt: 0.12, D: 14, look: "mixed" }), 1);
C("gourmet", "\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u043E\u0432\u0430\u0440", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0432\u0440\u0430\u0433 \u2014 \u044D\u0442\u043E \u0431\u043B\u044E\u0434\u043E.", (m) => m.pots > 45 ? 7 : 0, { heal: 0.2, hp: 0.1, potk: 0.6 }, {}, cs("c_cook", "\u041E\u0441\u0442\u0440\u043E\u0435 \u0431\u043B\u044E\u0434\u043E", "cone", 2.8, 14, 14, "throwOver", "pot", "#ff7a3a", "\u0412\u044B\u043F\u043B\u0451\u0441\u043A\u0438\u0432\u0430\u0435\u0442 \u043A\u0438\u043F\u044F\u0449\u0438\u0439 \u0441\u0443\u043F.", { L: 7, arc: 1.2, st: { burn: 6, slow: 3 } }), 1);
C("miner", "\u0414\u0438\u0442\u044F \u0440\u0443\u0434\u043D\u0438\u043A\u043E\u0432", "\u0421\u043B\u044B\u0448\u0438\u0442 \u0436\u0438\u043B\u0443 \u0437\u0430 \u0441\u0442\u043E \u0448\u0430\u0433\u043E\u0432.", (m) => m.gather > 70 ? 7.5 : 0, { def: 0.12, luck: 0.1, gath: 1 }, {}, cs("c_miner", "\u0416\u0438\u043B\u0430!", "beam", 2.9, 14, 16, "ham2", "pick", "#ffb86a", "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u0448\u0438\u043F\u044B \u0440\u0432\u0443\u0442\u0441\u044F \u0438\u0437 \u0437\u0435\u043C\u043B\u0438.", { L: 12, w: 2, look: "spikes", st: { stun: 1 } }), 1);
C("lucky", "\u041B\u044E\u0431\u0438\u043C\u0435\u0446 \u0421\u0443\u0434\u044C\u0431\u044B", "\u0410\u0444\u043E\u043D\u0435\u0441\u0430 \u044F\u0432\u043D\u043E \u043F\u043E\u0434\u044B\u0433\u0440\u044B\u0432\u0430\u0435\u0442.", (m) => m.luck >= 22 ? 8 : 0, { luck: 0.3, crit: 0.12 }, { def: -0.05 }, cs("c_lucky", "\u0411\u0440\u043E\u0441\u043E\u043A \u043A\u043E\u0441\u0442\u0435\u0439", "aoe", 1, 12, 14, "castUp", "dice", "#8affd8", "\u0423\u0440\u043E\u043D \u0441\u043B\u0443\u0447\u0430\u0435\u043D: \u043E\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \u0434\u043E \u0432\u043E\u0441\u044C\u043C\u0438\u043A\u0440\u0430\u0442\u043D\u043E\u0433\u043E.", { r: 5, dice: 1 }), 1);
C("hermit", "\u041C\u043E\u043B\u0447\u0430\u043B\u0438\u0432\u044B\u0439 \u043E\u0442\u0448\u0435\u043B\u044C\u043D\u0438\u043A", "\u041D\u0438 \u0441\u043B\u043E\u0432\u0430. \u041D\u0438 \u0434\u0440\u0443\u0433\u0430. \u041D\u0438 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B.", (m) => m.chat === 0 && m.solo > 0.95 && m.deaths <= 1 ? 7.5 : 0, { dmg: 0.16, def: 0.1 }, { party: -0.3 }, cs("c_hermit", "\u0422\u0438\u0448\u0438\u043D\u0430", "aoe", 2.4, 20, 20, "castUp", "mute", "#d0d8e8", "\u0412\u0440\u0430\u0433\u0438 \u0440\u044F\u0434\u043E\u043C \u043D\u0435\u043C\u0435\u044E\u0442: \u043D\u0435 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u043F\u0440\u0438\u0451\u043C\u044B.", { r: 7, st: { mute: 4, slow: 2 } }), 1);
var SUBS = {};
var SB = (id, n, d, b, minus, sk) => {
  SUBS[id] = { id, n, d, b, minus, sk };
};
var ss = (id, ...a2) => {
  K("sub", id, 20, ...a2);
  return id;
};
SB("swordsman", "\u041C\u0435\u0447\u043D\u0438\u043A", "\u041F\u0443\u0442\u0451\u043C \u043C\u0435\u0447\u043D\u0438\u043A\u0430 \u0438\u0434\u0443\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0430, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043A\u043B\u0438\u043D\u043E\u043A \u2014 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u0435 \u0440\u0443\u043A\u0438.", { dmg: 0.05, crit: 0.05 }, { mag: -0.05 }, [ss("u_sword1", "\u041F\u0430\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435", "guard", 0, 12, 10, "guardS", "parry", "#e8f0ff", "\u041F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B: \u043E\u0442\u0431\u0438\u0442\u044C \u0443\u0434\u0430\u0440 \u0438 \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u0442\u0440\u043E\u0439\u043D\u044B\u043C.", { t: 0.7, k: 1, ret: 3 }), ss("u_sword2", "\u0412\u0438\u0445\u0440\u044C \u0441\u0442\u0430\u043B\u0438", "aoe", 2.8, 18, 18, "kat4", "whirl", "#dff0ff", "\u041A\u0440\u0443\u0433\u043E\u0432\u043E\u0439 \u0440\u0430\u0437\u0440\u0435\u0437.", { r: 4.6, st: { bleed: 6 } })]);
SB("medic", "\u041B\u0435\u043A\u0430\u0440\u044C", "\u041F\u0443\u0442\u0451\u043C \u043B\u0435\u043A\u0430\u0440\u044F \u0438\u0434\u0443\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u043D\u0435 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E.", { heal: 0.15, mp: 0.05 }, { dmg: -0.05 }, [ss("u_med1", "\u0416\u0438\u0432\u0430\u044F \u0432\u043E\u0434\u0430", "zone", 0, 20, 22, "castUp", "heal", "#8affb0", "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043B\u0435\u0447\u0438\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u0440\u044F\u0434\u043E\u043C.", { r: 5, dur: 8, heal: 0.035 }), ss("u_med2", "\u041E\u0431\u0435\u0440\u0435\u0433", "buff", 0, 24, 18, "offerHand", "shield2", "#c8ffe8", "\u0429\u0438\u0442 \u043D\u0430 25% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0432\u0430\u043C \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0435.", { t: 10, party: 1, shield: 0.25 })]);
SB("archer", "\u041B\u0443\u0447\u043D\u0438\u043A", "\u041F\u0443\u0442\u0451\u043C \u043B\u0443\u0447\u043D\u0438\u043A\u0430 \u0438\u0434\u0443\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0430 \u0441 \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435\u043C \u0438 \u0445\u043E\u0440\u043E\u0448\u0438\u043C \u0437\u0440\u0435\u043D\u0438\u0435\u043C.", { crit: 0.08 }, { def: -0.05 }, [ss("u_arc1", "\u041A\u0430\u043F\u043A\u0430\u043D", "zone", 1.8, 12, 12, "pick", "trap", "#c8b080", "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u043F\u0430\u0441\u0442\u044C \u0432 \u0442\u0440\u0430\u0432\u0435.", { r: 1.6, dur: 12, once: 1, st: { root: 3, bleed: 5 } }), ss("u_arc2", "\u0421\u043E\u043A\u043E\u043B\u0438\u043D\u044B\u0439 \u0433\u043B\u0430\u0437", "buff", 0, 24, 14, "lookAround", "eye", "#ffe08a", "+30% \u043A \u043A\u0440\u0438\u0442\u0430\u043C \u043D\u0430 8 \u0441.", { t: 8, buff: { crit: 0.3 } })]);
SB("fighter", "\u0411\u043E\u0435\u0446", "\u041F\u0443\u0442\u0451\u043C \u0431\u043E\u0439\u0446\u0430 \u0438\u0434\u0443\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0430, \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u044E\u0449\u0438\u0435 \u0431\u043E\u0439 \u0431\u0435\u0437 \u043E\u0440\u0443\u0436\u0438\u044F.", { dmg: 0.05, hp: 0.05 }, { mag: -0.05 }, [ss("u_fig1", "\u0417\u0430\u0445\u0432\u0430\u0442 \u0438 \u0431\u0440\u043E\u0441\u043E\u043A", "strike", 3, 12, 12, "grabTail", "grab", "#ffc890", "\u0425\u0432\u0430\u0442\u0430\u0435\u0442 \u0438 \u0448\u0432\u044B\u0440\u044F\u0435\u0442 \u0432\u0440\u0430\u0433\u0430.", { rng: 2.2, arc: 1.2, wind: 0.3, kb: 18, st: { stun: 1.4 } }), ss("u_fig2", "\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0440\u0443\u0431\u0430\u0448\u043A\u0430", "buff", 0, 22, 12, "flexUp", "stone", "#d8c0a0", "\u221230% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0430\u043C \u043D\u0430 7 \u0441.", { t: 7, buff: { def: 0.3 } })]);
SB("rogue", "\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A", "\u041F\u0443\u0442\u0451\u043C \u0440\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A\u0430 \u0438\u0434\u0443\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0430, \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u044E\u0449\u0438\u0435 \u0441\u043A\u0440\u044B\u0442\u043D\u044B\u0439 \u0441\u0442\u0438\u043B\u044C \u0431\u043E\u044F, \u0443\u0431\u0438\u0432\u0430\u044F \u0438\u0441\u043F\u043E\u0434\u0442\u0438\u0448\u043A\u0430 \u0438 \u0432\u043E\u0440\u0443\u044F \u0432\u0435\u0449\u0438.", { spd: 0.05, coin: 0.2 }, { hp: -0.05 }, [ss("u_rog1", "\u041A\u0430\u0440\u043C\u0430\u043D\u043D\u0430\u044F \u043A\u0440\u0430\u0436\u0430", "strike", 1.4, 10, 8, "dag1", "coin", "#ffd84a", "\u0423\u0434\u0430\u0440, \u043F\u043E\u0441\u043B\u0435 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0443 \u0432\u0440\u0430\u0433\u0430 \u043C\u0435\u043D\u044C\u0448\u0435 \u043C\u043E\u043D\u0435\u0442, \u0430 \u0443 \u0432\u0430\u0441 \u0431\u043E\u043B\u044C\u0448\u0435.", { rng: 2.2, arc: 1.2, steal: 1 }), ss("u_rog2", "\u0414\u044B\u043C", "stealth", 0, 20, 14, "crouch", "hide", "#9090a8", "\u0418\u0441\u0447\u0435\u0437\u043D\u0443\u0442\u044C \u043D\u0430 4 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", { t: 4, first: 1 })]);
SB("mage", "\u041C\u0430\u0433", "\u041F\u0443\u0442\u0451\u043C \u043C\u0430\u0433\u0430 \u0438\u0434\u0443\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0430, \u0436\u0435\u043B\u0430\u044E\u0449\u0438\u0435 \u043E\u0431\u0443\u0437\u0434\u0430\u0442\u044C \u043C\u0430\u0433\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u0438\u043B\u044B \u0432 \u043F\u043E\u043B\u043D\u043E\u0439 \u043C\u0435\u0440\u0435.", { mag: 0.05, mp: 0.15 }, { def: -0.05, dmg: -0.05 }, [ss("u_mag1", "\u041C\u0430\u0433\u0438\u044F \u0442\u0435\u043B\u0435\u043F\u043E\u0440\u0442\u0430\u0446\u0438\u0438", "blink", 2, 9, 16, "castFwd", "portal", "#8ab8ff", "\u041F\u043E\u0440\u0442\u0430\u043B \u043D\u0430 12 \u043C\u0435\u0442\u0440\u043E\u0432, \u0432\u0437\u0440\u044B\u0432 \u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0435.", { D: 12, boom: 3, mul2: 2 }), ss("u_mag2", "\u0427\u0443\u0436\u0430\u044F \u0440\u0443\u043A\u0430", "proj", 3.4, 14, 22, "castFwd", "hand", "#a8c8ff", "\u041F\u043E\u0440\u0442\u0430\u043B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u0443 \u0435\u0433\u043E \u0436\u0435 \u0441\u0438\u043B\u0443.", { r: 0.6, v: 24, L: 18, look: "portal", st: { weak: 4 } })]);
var INST = {
  crypt: { n: "\u041F\u043E\u0434\u0432\u0430\u043B \u0445\u0440\u0430\u043C\u0430 \u0427\u0430\u0440\u043D\u044D\u043B\u044F", lv: 5, to: 9, world: "crypt", in: [0, 0], min: 1, time: 1200, d: "\u041D\u0435\u043A\u0440\u043E\u043C\u0430\u043D\u0442 \u0413\u0440\u0430\u0437\u2019\u0417\u0430\u0437 \u0441\u043D\u043E\u0432\u0430 \u043F\u0440\u0438\u043D\u044F\u043B\u0441\u044F \u0437\u0430 \u0441\u0432\u043E\u0451.", gate: "templeFront", st: [{ t: "\u0421\u043F\u0443\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0438 \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043A\u043E\u0440\u0438\u0434\u043E\u0440", at: [0, 22], r: 4, m: [["mandr", 4]] }, { t: "\u041F\u0440\u043E\u0431\u0438\u0442\u044C\u0441\u044F \u043A \u0434\u0432\u0435\u0440\u044F\u043C", at: [0, 40], r: 4, m: [["mandr", 3], ["wisp", 2]] }, { t: "\u0420\u0430\u0437\u043E\u0433\u043D\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u0436\u0443 \u0440\u0438\u0442\u0443\u0430\u043B\u0430", at: [0, 60], r: 6, m: [["emandr", 1], ["wisp", 3]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0413\u0440\u0430\u0437\u2019\u0417\u0430\u0437\u0430", at: [0, 66], boss: "b_graz", m: [] }] },
  mine: { n: "\u0420\u0443\u0434\u043D\u0438\u043A \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u043E\u0432", lv: 7, to: 11, world: "arkanum", in: [74, -111], priv: 1, min: 1, time: 1200, d: "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u043B\u0438 \u0436\u0438\u043B\u0443.", gate: "mineOut", st: [{ t: "\u0417\u0430\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0445\u043E\u0434", at: [80, -111], r: 2, m: [["golem", 3], ["bat", 3]] }, { t: "\u041F\u0440\u043E\u0439\u0442\u0438 \u043A \u0436\u0438\u043B\u0435", at: [98, -111], r: 2.4, m: [["golem", 4], ["bat", 4]] }, { t: "\u0421\u043B\u043E\u043C\u0438\u0442\u044C \u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u0430", at: [112, -111], r: 2.4, m: [["egolem", 1], ["golem", 2]] }, { t: "\u0420\u0430\u0437\u0431\u0443\u0434\u0438\u0442\u044C \u0438 \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0445\u043E\u0437\u044F\u0438\u043D\u0430", at: [118, -111], boss: "b_golem", m: [] }] },
  swamp: { n: "\u0422\u043E\u043F\u0438 \u0423\u0440\u0444\u0435\u0438", lv: 9, to: 13, world: "swamp", in: [0, 38], min: 1, time: 1500, d: "\u0420\u0443\u0441\u0430\u043B\u043A\u0430 \u0438 \u043A\u043E\u0439 \u0434\u0435\u043B\u044F\u0442 \u0431\u043E\u043B\u043E\u0442\u043E. \u0414\u0435\u043B\u0438\u0442\u044C \u0441 \u0432\u0430\u043C\u0438 \u043D\u0435 \u0445\u043E\u0442\u044F\u0442.", gate: "swamp", st: [{ t: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0431\u0435\u0440\u0435\u0433", at: [0, 26], r: 6, m: [["mandr", 5], ["bslime", 2]] }, { t: "\u041E\u0431\u043E\u0439\u0442\u0438 \u043B\u0430\u0433\u0443\u043D\u0443", at: [-20, 21], r: 5, m: [["emandr", 1], ["spider", 3]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0423\u0440\u0444\u0435\u044E", at: [0, 20], boss: "b_urfeya", m: [] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u041A\u0440\u043E\u043A\u0430", at: [2, 26], boss: "b_krok", m: [] }] },
  garden: { n: "\u0421\u0430\u0434 \u0427\u0430\u0440\u043D\u044D\u043B\u044F", lv: 11, to: 15, world: "n_garden", in: [0, 30], min: 1, time: 1500, d: "\u0421\u0430\u0434 \u0431\u043E\u0433\u0430 \u043F\u043B\u043E\u0434\u043E\u0440\u043E\u0434\u0438\u044F \u0440\u0430\u0437\u0440\u043E\u0441\u0441\u044F \u0438 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043B \u0441\u043B\u0443\u0448\u0430\u0442\u044C\u0441\u044F.", gate: "templeFront", st: [{ t: "\u0412\u043E\u0439\u0442\u0438 \u0432 \u0441\u0430\u0434", at: [0, 16], r: 6, m: [["mandr", 5], ["slime", 3]] }, { t: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u0448\u0438\u043F\u044B", at: [-18, 0], r: 6, m: [["treant", 2], ["spider", 4]] }, { t: "\u041E\u0440\u0430\u043D\u0436\u0435\u0440\u0435\u044F", at: [18, -8], r: 6, m: [["treant", 3], ["emandr", 1]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u0443", at: [0, -28], boss: "b_queen", m: [] }] },
  camp: { n: "\u041B\u0430\u0433\u0435\u0440\u044C \u0433\u043E\u0431\u043B\u0438\u043D\u043E\u0432", lv: 13, to: 17, world: "arkanum", in: [-62, -250], priv: 1, min: 1, time: 1200, d: "\u0428\u0430\u043C\u0430\u043D \u041A\u0443\u0442\u0430\u043D \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u043F\u043B\u0435\u043C\u044F.", gate: "campGate", st: [{ t: "\u0421\u043D\u044F\u0442\u044C \u0434\u043E\u0437\u043E\u0440", at: [-62, -260], r: 6, m: [["goblin", 4], ["goblinA", 2]] }, { t: "\u0412\u044B\u0441\u0442\u043E\u044F\u0442\u044C \u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u043B\u0435\u043C\u0435\u043D\u0438", at: [-62, -270], r: 9, m: [["goblin", 6], ["goblinB", 2], ["goblinA", 3]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u041A\u0443\u0442\u0430\u043D\u0430", at: [-62, -276], boss: "b_kutan", m: [] }] },
  den: { n: "\u041B\u043E\u0433\u043E\u0432\u043E \u0412\u043E\u0440\u0434\u0443\u043A\u0430", lv: 14, to: 18, world: "arkanum", in: [14, -290], priv: 1, min: 1, time: 1200, d: "\u0422\u0435\u043D\u0435\u0432\u0430\u044F \u0441\u0442\u0430\u044F \u0432\u044B\u0440\u043E\u0441\u043B\u0430. \u0412\u043E\u0436\u0430\u043A \u2014 \u0442\u043E\u0436\u0435.", gate: "den", st: [{ t: "\u0412\u044B\u043C\u0430\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u044E", at: [6, -284], r: 9, m: [["swolf", 5]] }, { t: "\u0412\u0442\u043E\u0440\u0430\u044F \u0432\u043E\u043B\u043D\u0430", at: [-6, -284], r: 10, m: [["swolf", 7]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0412\u043E\u0440\u0434\u0443\u043A\u0430", at: [2, -286], boss: "b_vorduk", m: [] }] },
  arena: { n: "\u0410\u0440\u0435\u043D\u0430 \u0421\u0443\u0434\u044C\u0431\u044B: \u0434\u0443\u044D\u0442\u044B", lv: 14, to: 20, world: "arena", in: [-9, 0], min: 1, time: 900, d: "\u0422\u0440\u0438 \u0434\u0443\u044D\u0442\u0430. \u0422\u043E\u043B\u043F\u0430. \u041D\u0438\u043A\u0430\u043A\u0438\u0445 \u043F\u0440\u0430\u0432\u0438\u043B.", gate: "arenaOut", st: [{ t: "\u041F\u0435\u0440\u0432\u044B\u0439 \u0431\u043E\u0439: \u041A\u0430\u043B\u0438\u0434\u043E\u0440", at: [6, 0], boss: "b_kali", m: [] }, { t: "\u0412\u0442\u043E\u0440\u043E\u0439 \u0431\u043E\u0439: \u042D\u043D\u0430\u0440\u0438\u043E\u043D", at: [6, 0], boss: "b_enar", m: [] }, { t: "\u0424\u0438\u043D\u0430\u043B: \u0410\u043A\u0438\u043E \u0438 \u0427\u0430\u043A\u0430\u043D", at: [6, 0], boss: "b_akio", m: [["b_chakan", 1]] }] },
  sewer: { n: "\u041A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u041D\u0438\u0440\u043C\u0430\u0442\u0430", lv: 17, to: 21, world: "sewer", in: [-2.6, 1], min: 1, time: 1800, d: "\u0427\u0442\u043E-\u0442\u043E \u0448\u0435\u043F\u0447\u0435\u0442 \u0437\u0430 \u0440\u0436\u0430\u0432\u043E\u0439 \u0434\u0432\u0435\u0440\u044C\u044E. \u0413\u043E\u043B\u043E\u0441\u043E\u043C \u0421\u0430\u0446\u0443.", gate: "cellar", st: [{ t: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0442\u0443\u043D\u043D\u0435\u043B\u044C", at: [2, -24], r: 3, m: [["bslime", 4], ["bat", 4]] }, { t: "\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430 \u0432\u043E\u0441\u0442\u043E\u043A", at: [28, -40], r: 3, m: [["spider", 5], ["wisp", 2]] }, { t: "\u041D\u0438\u0436\u043D\u0438\u0439 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440", at: [12, -74], r: 3, m: [["wisp", 6]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u041E\u0442\u0433\u043E\u043B\u043E\u0441\u043E\u043A \u0421\u0430\u0446\u0443", at: [-8, -113], boss: "b_orb", m: [] }] },
  trial: { n: "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u0410\u0444\u043E\u043D\u0435\u0441\u044B", lv: 19, to: 24, world: "hall", in: [0, 11], min: 1, time: 900, d: "\u0411\u043E\u0433\u0438\u043D\u044F \u0441\u0443\u0434\u044C\u0431\u044B \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u0442 \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C\u0441\u044F \u0441 \u0441\u043E\u0431\u043E\u0439.", gate: "temple", st: [{ t: "\u0412\u044B\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u0440\u0443\u0433", at: [0, -2], r: 9, m: [["statue", 4]] }, { t: "\u0412\u044B\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0432\u0442\u043E\u0440\u043E\u0439 \u043A\u0440\u0443\u0433", at: [0, -2], r: 10, m: [["statue", 3], ["wisp", 5]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0441\u0432\u043E\u044E \u0422\u0435\u043D\u044C", at: [0, -4], boss: "b_shade", m: [] }] },
  pack: { n: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044C\u0435 \u0441\u0442\u0430\u0438", lv: 22, to: 27, world: "pack", in: [0, 2], min: 1, time: 2100, d: "\u041E\u043D \u0445\u043E\u0442\u0435\u043B \u0441\u043F\u0430\u0441\u0442\u0438 \u0441\u0442\u0430\u044E \u0438 \u0437\u0430\u043A\u043B\u044E\u0447\u0438\u043B \u0441\u0434\u0435\u043B\u043A\u0443. \u0421\u0442\u0430\u044F \u043F\u043E\u043C\u043D\u0438\u0442.", gate: "bfGate", st: [{ t: "\u041F\u0440\u043E\u0439\u0442\u0438 \u043B\u0435\u0441", at: [0, -34], r: 6, m: [["werem", 3], ["werew", 2]] }, { t: "\u041A\u043E\u0441\u0442\u0451\u0440 \u0441\u0442\u0430\u0438", at: [-4, -98], r: 7, m: [["werem", 4], ["werew", 3]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0410\u043B\u044C\u0444\u0443", at: [-4, -100], boss: "b_alpha", m: [] }, { t: "\u041F\u0435\u0449\u0435\u0440\u0430", at: [4, -150], r: 5, m: [["werew", 5], ["knight", 1]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0422\u0435\u043D\u0435\u043F\u0440\u043E\u043A\u043B\u044F\u0442\u043E\u0433\u043E", at: [4, -198], boss: "b_cursed", m: [] }] },
  demon: { n: "\u0425\u0440\u0430\u043C \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", lv: 28, to: 34, world: "n_demon", in: [0, 34], min: 1, time: 2400, d: "\u0414\u0435\u043C\u043E\u043D, \u0441 \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u0442\u043E\u0440\u0433\u043E\u0432\u0430\u043B\u0441\u044F \u0432\u043E\u0436\u0430\u043A, \u0432\u0441\u0451 \u0435\u0449\u0451 \u0436\u0434\u0451\u0442 \u043D\u043E\u0432\u044B\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432.", gate: "bfOut", st: [{ t: "\u041C\u043E\u0441\u0442", at: [0, 16], r: 5, m: [["imp", 6]] }, { t: "\u0417\u0430\u043B \u043F\u043E\u0434\u043F\u0438\u0441\u0435\u0439", at: [0, -4], r: 8, m: [["cult", 4], ["knight", 2]] }, { t: "\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0435 \u043F\u0435\u0447\u0438", at: [0, -22], r: 8, m: [["imp", 5], ["cult", 3], ["knight", 2]] }, { t: "\u0420\u0430\u0437\u043E\u0440\u0432\u0430\u0442\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440", at: [0, -44], boss: "b_demon", m: [] }] },
  wreck: { n: "\u0420\u0443\u0434\u043D\u0438\u043A \u0433\u043D\u043E\u043B\u043B\u043E\u0432", lv: 15, to: 19, world: "n_mine", land: "n_coast", min: 1, time: 1500, d: "\u0428\u0442\u0440\u0435\u043A \u0438\u0434\u0451\u0442 \u043F\u043E \u043A\u0440\u0443\u0433\u0443. \u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0445\u043E\u0437\u044F\u0438\u043D\u0443 \u0437\u0430\u043F\u0435\u0440\u0442\u044B, \u0430 \u043A\u043B\u044E\u0447 \u0445\u043E\u0434\u0438\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043E\u0434\u043D\u0438\u043C \u0438\u0437 \u043D\u0430\u0434\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u043E\u0432. \u0421 \u043A\u0430\u043A\u0438\u043C, \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u043F\u043E-\u0440\u0430\u0437\u043D\u043E\u043C\u0443.", gate: "wreckG", st: [{ t: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0445\u043E\u0434\u043D\u043E\u0439 \u0437\u0430\u043B", at: [0, 14], r: 6, m: [["gnoll", 5], ["gnollA", 2]] }, { t: "\u041E\u0431\u043E\u0439\u0442\u0438 \u0440\u0443\u0434\u043D\u0438\u043A \u0438 \u0437\u0430\u0431\u0440\u0430\u0442\u044C \u043A\u043B\u044E\u0447", hunt: "gnollK", at: [-32, 2], pts: [[-32, 2], [-28, -30], [30, -26], [32, 4]], r: 5, m: [["gnoll", 7], ["gnollA", 3]] }, { t: "\u041F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A \u043F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438", at: [2, -42], r: 6, m: [["gnollK", 1], ["gnoll", 3], ["gnollA", 1]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0445\u043E\u0437\u044F\u0438\u043D\u0430 \u0440\u0443\u0434\u043D\u0438\u043A\u0430", at: [2, -78], boss: "b_gnoll", m: [] }] },
  ice: { n: "\u041B\u043E\u0433\u043E\u0432\u043E \u0445\u0440\u0443\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0430\u0443\u043A\u043E\u0432", lv: 26, to: 31, world: "n_web", land: "n_frost", min: 1, time: 1800, d: "\u041F\u0430\u0443\u043A\u043E\u0432 \u043D\u0435 \u0432\u0438\u0434\u043D\u043E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0443\u0442. \u041F\u0430\u0443\u0442\u0438\u043D\u0430 \u0440\u0435\u0436\u0435\u0442. \u0412\u043D\u0438\u0437\u0443 \u0442\u043A\u0451\u0442 \u0442\u0430, \u0447\u0442\u043E \u0441\u0442\u0430\u0440\u0448\u0435 \u043B\u0435\u0434\u043D\u0438\u043A\u0430.", gate: "iceG", st: [{ t: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0441\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0439 \u0437\u0430\u043B", at: [6, 20], r: 6, m: [["cspid", 7]] }, { t: "\u0420\u0430\u0437\u043E\u0440\u0438\u0442\u044C \u043A\u043B\u0430\u0434\u043E\u0432\u0443\u044E", at: [-20, 2], r: 7, m: [["cspidE", 1], ["cspid", 5], ["fwisp", 3]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0434\u0432\u0443\u0433\u043B\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0440\u0430\u0436\u0430", at: [-6, -30], boss: "b_bear", m: [["iwolf", 3]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0425\u0440\u0443\u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0442\u043A\u0430\u0447\u0438\u0445\u0443", at: [0, -78], boss: "b_web", m: [["cspid", 1]] }] },
  tomb: { n: "\u0417\u0430\u0442\u0435\u0440\u044F\u043D\u043D\u043E\u0435 \u0441\u0432\u044F\u0442\u0438\u043B\u0438\u0449\u0435", lv: 35, to: 40, world: "n_vault", land: "n_sand", need: "q_heart", min: 1, time: 2100, d: "\u0414\u0432\u0435\u0440\u044C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435, \u0430 \u043D\u043E\u0441\u044F\u0442 \u0435\u0433\u043E \u043F\u0435\u0441\u0447\u0430\u043D\u044B\u0435 \u0447\u0435\u0440\u0432\u0438. \u0426\u0430\u0440\u044C \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0441\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0430\u0447\u0435.", gate: "tombG", st: [{ t: "\u0417\u0430\u043B \u0441\u0442\u0440\u0430\u0436\u0435\u0439", at: [0, 22], r: 7, m: [["mummy", 6], ["sgolem", 1]] }, { t: "\u041A\u0440\u044B\u043B\u044C\u044F \u0441\u0432\u044F\u0442\u0438\u043B\u0438\u0449\u0430", at: [0, -10], pts: [[-26, 14], [26, 14], [-30, -18], [30, -18], [0, -10]], r: 5, m: [["mummy", 7], ["scorp", 4], ["sgolem", 2], ["escorp", 1]] }, { t: "\u041F\u043E\u0440\u043E\u0433", at: [0, -44], r: 6, m: [["escorp", 1], ["mummy", 6], ["sgolem", 2]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0446\u0430\u0440\u044F \u0431\u0435\u0437 \u0438\u043C\u0435\u043D\u0438", at: [0, -82], boss: "b_phar", m: [["mummy", 1]] }] },
  hive: { n: "\u0423\u043B\u0435\u0439", lv: 37, to: 40, world: "n_hive", land: "n_sand", min: 1, time: 2400, d: "\u041A\u0438\u0441\u043B\u043E\u0442\u0430, \u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u0434\u0432\u0435 \u0433\u043E\u043B\u043E\u0432\u044B \u043D\u0430 \u043E\u0434\u043D\u043E\u043C \u0441\u0442\u0440\u0430\u0436\u0435. \u0417\u0430 \u043A\u0430\u0436\u0434\u043E\u0435 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0430\u044E\u0442 \u043E\u0441\u043A\u043E\u043B\u043E\u043A \u043F\u0435\u0447\u0430\u0442\u0438. \u0421\u0435\u043C\u044C \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0442\u043E, \u0447\u0442\u043E \u043F\u043E\u0434 \u043C\u0430\u0442\u043A\u043E\u0439.", gate: "hiveG", st: [{ t: "\u0412\u043E\u0439\u0442\u0438 \u0432 \u0443\u043B\u0435\u0439", at: [0, 24], r: 7, m: [["ant", 7], ["antA", 2]] }, { t: "\u041A\u0438\u0441\u043B\u043E\u0442\u043D\u044B\u0439 \u0445\u043E\u0434", at: [-40, -16], pts: [[-28, 14], [-40, -16], [-12, -14]], r: 6, m: [["antS", 2], ["ant", 6], ["antA", 4]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u043F\u0430\u043B\u0430\u0447\u0430 \u0440\u043E\u044F", at: [38, -30], boss: "b_mant", m: [["ant", 1]] }, { t: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0434\u0432\u0443\u0433\u043B\u0430\u0432\u043E\u0433\u043E \u0441\u0442\u0440\u0430\u0436\u0430", at: [6, -42], boss: "b_ant", m: [["ant", 1], ["antA", 1]] }, { t: "\u0423\u0431\u0438\u0442\u044C \u043C\u0430\u0442\u043A\u0443 \u0440\u043E\u044F", at: [6, -88], boss: "b_hive", m: [["ant", 1], ["antA", 1]] }] },
  tower: { n: "\u0411\u0430\u0448\u043D\u044F \u0421\u0443\u0434\u044C\u0431\u044B", lv: 12, to: 40, world: "hall", in: [0, 11], min: 1, time: 5400, d: "\u042D\u0442\u0430\u0436 \u0437\u0430 \u044D\u0442\u0430\u0436\u043E\u043C, \u043F\u043E\u043A\u0430 \u0434\u0435\u0440\u0436\u0430\u0442 \u043D\u043E\u0433\u0438. \u041B\u0443\u0447\u0448\u0438\u0435 \u2014 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u043F\u043E\u0447\u0451\u0442\u0430.", gate: "arenaOut", tower: 1, st: [] }
};
var TOWER = [["slime", "rabbit", "bat"], ["wolf", "mandr", "spider"], ["goblin", "goblinA", "goblinB"], ["golem", "treant", "bslime"], ["bandit", "banditA", "wisp"], ["swolf", "statue", "emandr"], ["werem", "werew", "imp"], ["knight", "cult", "imp"], ["crab", "jelly", "pirate"], ["iwolf", "yeti", "fwisp"], ["igolem", "yeti", "iwolf"], ["scorp", "nomad", "nomadA"], ["mummy", "sgolem", "scorp"]];
var TBOSS = ["b_golem", "b_urfeya", "b_kutan", "b_vorduk", "b_orb", "b_shade", "b_alpha", "b_cursed", "b_capt", "b_frost", "b_demon", "b_phar"];
var tier = (ks, a2, b) => ks.flatMap((k) => [0, 1, 2, 3, 4, 5].slice(a2, b).map((t) => k + t));
var slotOf = (s2, max = 9) => Object.keys(ITEMS).filter((i) => s2.includes(ITEMS[i].slot) && ITEMS[i].c > 0 && !ITEMS[i].cos && ITEMS[i].r <= max);
for (const id in INST) if (CAVES[INST[id].world]) INST[id].in = CAVES[INST[id].world].in;
var SHOPS = {
  smith: { n: "\u0411\u043E\u0440\u0433", t: "\u043E\u0440\u0443\u0436\u0435\u0439\u043D\u0438\u043A", sell: tier(["sword", "great", "katana", "daggers", "spear", "hammer", "scythe", "rapier", "axes", "fist"], 0, 5) },
  bower: { n: "\u042D\u043D\u044C\u044F", t: "\u043B\u0443\u0447\u043D\u044B\u0445 \u0434\u0435\u043B \u043C\u0430\u0441\u0442\u0435\u0440", sell: tier(["bow", "chakram", "fans"], 0, 6).concat(["spear5", "daggers5"]) },
  mage: { n: "\u0418\u0432\u0435\u0442", t: "\u043F\u043E\u0441\u043E\u0445\u0438 \u0438 \u043A\u043D\u0438\u0433\u0438", sell: tier(["staff", "tome"], 0, 6).concat(["p_mp1", "h_wiz", "h_wiz2"]) },
  armor: { n: "\u0414\u043E\u0440\u0435\u043D", t: "\u0431\u0440\u043E\u043D\u043D\u0438\u043A", sell: slotOf(["body", "hands", "feet"], 3) },
  tailor: { n: "\u041C\u0438\u0440\u0430", t: "\u043F\u043E\u0440\u0442\u043D\u0438\u0445\u0430", sell: slotOf(["head", "back", "neck", "waist"], 3) },
  jewel: { n: "\u042D\u043B\u0438\u0430\u043D", t: "\u044E\u0432\u0435\u043B\u0438\u0440", sell: slotOf(["ring", "neck"], 3).concat(["h_tiara"]) },
  alch: { n: "\u041D\u044D\u043B\u043B\u0430", t: "\u0442\u0440\u0430\u0432\u043D\u0438\u0446\u0430", sell: ["p_hp1", "p_hp2", "p_hp3", "p_mp1", "p_str", "p_def", "p_spd", "p_xp", "h_grass", "h_mint"] },
  food: { n: "\u0422\u043E\u0431\u0438", t: "\u043F\u0435\u043A\u0430\u0440\u044C", sell: ["food_carrot", "food_soup", "p_home"] },
  fancy: { n: "\u0421\u0430\u0439\u0440\u0430", t: "\u0434\u0438\u043A\u043E\u0432\u0438\u043D\u044B \u0438 \u043D\u0430\u0440\u044F\u0434\u044B", sell: Object.keys(ITEMS).filter((i) => ITEMS[i].cos) },
  master: { n: "\u0410\u043A\u0441\u0435\u043B\u043B", t: "\u043B\u0443\u0447\u0448\u0435\u0435 \u043E\u0440\u0443\u0436\u0438\u0435 \u0410\u0440\u043A\u0430\u043D\u0443\u043C\u0430", sell: tier(WTK, 5, 6), lv: 27 },
  sea: { n: "\u0422\u0438\u043C\u043E", t: "\u0440\u044B\u0431\u0430\u043A \u0438 \u0442\u043E\u0440\u0433\u043E\u0432\u0435\u0446", sell: ["p_hp1", "p_hp2", "p_mp1", "p_home", "food_soup", "h_tri", "r_pearl", "b_sea"] },
  furs: { n: "\u0421\u043E\u0439\u043A\u0430", t: "\u0442\u0440\u0430\u0432\u043D\u0438\u0446\u0430 \u043F\u0435\u0440\u0435\u0432\u0430\u043B\u0430", sell: ["p_hp2", "p_hp3", "p_mp1", "p_def", "p_home", "food_soup", "g_furm", "f_ice", "b_furc", "c_tea", "c_fur"] },
  sands: { n: "\u0414\u0430\u0440\u0438\u043D", t: "\u0442\u043E\u0440\u0433\u043E\u0432\u0435\u0446 \u043A\u0430\u0440\u0430\u0432\u0430\u043D\u043E\u0432", sell: ["c_flask", "c_veil", "p_hp2", "p_hp3", "p_mp1", "p_str", "p_spd", "p_xp", "p_home", "h_turb", "b_dune", "r_sun"] }
};
var NPCS = {
  smith: ["borg", "n_market", "smith", { shop: "smith", forge: 1 }],
  bower: ["n_enya", "n_market", "bower", { shop: "bower" }],
  mage: ["mage", "n_market", "mage", { shop: "mage" }],
  armor: ["guard2", "n_market", "armor", { shop: "armor" }],
  tailor: ["mira", "n_market", "tailor", { shop: "tailor", dye: 1 }],
  jewel: ["elian", "n_market", "jewel", { shop: "jewel" }],
  alch: ["nella", "n_market", "alch", { shop: "alch" }],
  food: ["toby", "n_market", "food", { shop: "food" }],
  fancy: ["mage2", "n_market", "fancy", { shop: "fancy" }],
  master: ["n_axel", "n_market", "master", { shop: "master" }],
  auc: ["merchant", "n_market", "auc", { auc: 1, n: "\u041B\u0438\u043D\u0430", t: "\u0442\u043E\u0440\u0433\u0438 \u0438\u0433\u0440\u043E\u043A\u043E\u0432" }],
  clan: ["n_clerk", "n_market", "clan", { clan: 1, n: "\u0413\u0430\u0440\u0442", t: "\u043F\u0430\u043B\u0430\u0442\u0430 \u043A\u043B\u0430\u043D\u043E\u0432" }],
  bank: ["clerk", "n_market", "bank", { board: 1, n: "\u042D\u0439\u0440\u0430", t: "\u0434\u043E\u0441\u043A\u0430 \u043F\u043E\u0447\u0451\u0442\u0430" }],
  guild: ["stefan", "n_market", "guild", { q: 1, n: "\u0421\u0442\u0435\u0444\u0430\u043D", t: "\u0433\u0438\u043B\u044C\u0434\u0438\u044F \u0438\u0441\u043A\u0430\u0442\u0435\u043B\u0435\u0439" }],
  tele: ["n_tele", "n_market", "tele", { tele: 1, n: "\u041A\u0438\u043B\u043B\u0438\u0430\u043D", t: "\u043F\u0435\u0440\u0435\u0445\u043E\u0434\u044B" }],
  train: ["brus", "n_market", "train", { train: 1, n: "\u0411\u0440\u044E\u0441", t: "\u043C\u0430\u0441\u0442\u0435\u0440 \u043D\u0430\u0432\u044B\u043A\u043E\u0432" }],
  brun: ["brun", "n_market", "brun", { q: 1, n: "\u0411\u0440\u0443\u043D", t: "\u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438" }],
  cook: ["marta", "n_market", "cook", { q: 1, n: "\u041C\u0430\u0440\u0442\u0430", t: "\u0442\u0440\u0430\u043A\u0442\u0438\u0440\u0449\u0438\u0446\u0430" }],
  bard: ["jonas", "n_market", "bard", { q: 1, n: "\u0419\u043E\u043D\u0430\u0441", t: "\u0441\u0442\u0440\u0430\u043D\u043D\u0438\u043A" }],
  agna: ["n_agna", "n_coast", "fish1", { q: 1, n: "\u0410\u0433\u043D\u0430", t: "\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438" }],
  timo: ["n_timo", "n_coast", "fish2", { shop: "sea" }],
  yurga: ["n_yurga", "n_frost", "cold1", { q: 1, n: "\u042E\u0440\u0433\u0430", t: "\u0441\u0442\u0430\u0440\u0448\u0430\u044F \u043F\u043E\u0433\u043E\u043D\u0449\u0438\u043A\u043E\u0432" }],
  soika: ["n_soika", "n_frost", "cold2", { shop: "furs" }],
  safir: ["n_safir", "n_sand", "dry1", { q: 1, n: "\u0421\u0430\u0444\u0438\u0440", t: "\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u0448\u0430\u0442\u0440\u043E\u0432" }],
  darin: ["n_darin", "n_sand", "dry2", { shop: "sands" }]
};
var RESET_COST = 300;
var QUESTS = {};
var Q = (id, by, lv, n, d, goal, rw, o = {}) => {
  QUESTS[id] = Object.assign({ id, by, lv, n, d, goal, xp: rw[0], c: rw[1], it: rw[2] || {} }, o);
};
Q("n1", "guild", 1, "\u0421 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F", "\xAB\u0415\u0449\u0451 \u043E\u0434\u0438\u043D \u0448\u0435\u0441\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u0438\u043B\u0435\u0442\u043D\u0438\u0439? \u041F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E. \u0417\u0430\u043F\u0438\u0448\u0443. \u041F\u0440\u043E\u0439\u0434\u0438\u0441\u044C \u043F\u043E \u0440\u044B\u043D\u043A\u0443, \u0437\u0430\u0433\u043B\u044F\u043D\u0438 \u043A \u0411\u0440\u044E\u0441\u0443 \u2014 \u043E\u043D \u043F\u043E\u043A\u0430\u0436\u0435\u0442, \u0441 \u043A\u0430\u043A\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0436\u0430\u0442 \u043A\u0443\u043B\u0430\u043A\xBB.", [["talk", "train"]], [80, 10, { p_hp1: 3 }], { main: 1 });
Q("n2", "guild", 1, "\u041F\u0440\u0438\u043D\u0435\u0441\u0438-\u043F\u043E\u0434\u0430\u0439", "\xAB\u041A\u0440\u043E\u043B\u0438\u043A\u0438 \u043E\u0431\u043D\u0430\u0433\u043B\u0435\u043B\u0438. \u041D\u0430 \u043F\u043E\u043B\u0435 \u0437\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u044B\u043C\u0438 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0443 \u043D\u0435 \u0434\u0430\u044E\u0442. \u0412\u043E\u0441\u0435\u043C\u044C \u0448\u0442\u0443\u043A, \u0438 \u043F\u043E\u043B\u0435 \u0432\u0437\u0434\u043E\u0445\u043D\u0451\u0442\xBB.", [["kill", "rabbit", 8]], [180, 24, { f_boots: 1 }], { main: 1, after: "n1" });
Q("n3", "cook", 1, "\u041C\u043E\u0440\u043A\u043E\u0432\u044C \u0434\u043B\u044F \u043F\u0438\u0440\u043E\u0433\u0430", "\xAB\u0423 \u0411\u0440\u0430\u043C\u0430 \u0432 \u043E\u0433\u043E\u0440\u043E\u0434\u0435 \u043C\u043E\u0440\u043A\u043E\u0432\u044C \u043F\u043E\u0441\u043F\u0435\u043B\u0430, \u0430 \u043D\u043E\u0433\u0438 \u043C\u043E\u0438 \u043D\u0435 \u043F\u043E\u0441\u043F\u0435\u043B\u0438. \u041F\u0440\u0438\u043D\u0435\u0441\u0451\u0448\u044C \u0448\u0435\u0441\u0442\u044C \u2014 \u043D\u0430\u043A\u043E\u0440\u043C\u043B\u044E\xBB.", [["get", "m_carrot", 6]], [140, 20, { food_carrot: 3 }]);
Q("n4", "guild", 3, "\u041B\u0438\u043F\u043A\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430", "\xAB\u0421\u043B\u0438\u0437\u043D\u0438 \u0437\u0430\u043F\u043E\u043B\u0437\u0430\u044E\u0442 \u0432 \u0433\u043E\u0440\u043E\u0434. \u0421\u0442\u0440\u0430\u0436\u0430 \u0440\u0443\u0433\u0430\u0435\u0442\u0441\u044F, \u0441\u0430\u043F\u043E\u0433\u0438 \u0442\u043E\u0436\u0435. \u0420\u0430\u0437\u0431\u0435\u0440\u0438\u0441\u044C\xBB.", [["kill", "slime", 10]], [320, 40, { p_mp1: 2, g_wrap: 1 }], { main: 1, after: "n2" });
Q("n5", "guild", 4, "\u0417\u0443\u0431\u044B \u0443 \u0434\u043E\u0440\u043E\u0433\u0438", "\xAB\u0412\u043E\u043B\u043A\u0438 \u043F\u043E\u0434\u043E\u0448\u043B\u0438 \u043A \u0442\u0440\u0430\u043A\u0442\u0443. \u041A\u0430\u0440\u0430\u0432\u0430\u043D\u044B \u0432\u0441\u0442\u0430\u043B\u0438, \u0430 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C\u0438 \u0438 \u043C\u043E\u0451 \u0436\u0430\u043B\u043E\u0432\u0430\u043D\u044C\u0435\xBB.", [["kill", "wolf", 10]], [480, 60, { b_leather: 1 }], { main: 1, after: "n4" });
Q("n6", "guild", 5, "\u041F\u043E\u0434\u0432\u0430\u043B \u0445\u0440\u0430\u043C\u0430", "\xAB\u041F\u043E\u0434 \u0445\u0440\u0430\u043C\u043E\u043C \u0427\u0430\u0440\u043D\u044D\u043B\u044F \u043E\u043F\u044F\u0442\u044C \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0437\u0435\u043B\u0451\u043D\u044B\u043C. \u0412 \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0440\u0430\u0437 \u043E\u0442\u0442\u0443\u0434\u0430 \u0432\u044B\u0448\u043B\u0438 \u0434\u0432\u043E\u0435. \u0421\u043F\u0443\u0441\u043A\u0430\u0439\u0441\u044F, \u043B\u0443\u0447\u0448\u0435 \u043D\u0435 \u043E\u0434\u0438\u043D\xBB.", [["inst", "crypt"]], [700, 110, { h_wiz: 1 }], { main: 1, after: "n5" });
Q("n7", "guild", 7, "\u0420\u0443\u0434\u043D\u0438\u043A \u043C\u043E\u043B\u0447\u0438\u0442", "\xAB\u0420\u0443\u0434\u043E\u043A\u043E\u043F\u044B \u0441\u0431\u0435\u0436\u0430\u043B\u0438. \u0413\u043E\u0432\u043E\u0440\u044F\u0442, \u043A\u0430\u043C\u043D\u0438 \u0432\u0441\u0442\u0430\u043B\u0438 \u0438 \u043F\u043E\u0448\u043B\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u043A\u0430\u043C\u043D\u0438 \u043B\u0438 \u044D\u0442\u043E\xBB.", [["kill", "golem", 8], ["inst", "mine"]], [950, 160, { w_flask: 1 }], { main: 1, after: "n6" });
Q("n8", "guild", 9, "\u0411\u043E\u043B\u043E\u0442\u043D\u0430\u044F \u043F\u0435\u0441\u043D\u044F", "\xAB\u041A\u0442\u043E-\u0442\u043E \u043F\u043E\u0451\u0442 \u043D\u0430 \u0431\u043E\u043B\u043E\u0442\u0435, \u0438 \u043B\u044E\u0434\u0438 \u0438\u0434\u0443\u0442 \u043D\u0430 \u0433\u043E\u043B\u043E\u0441. \u041D\u0435 \u0438\u0434\u0438 \u043D\u0430 \u0433\u043E\u043B\u043E\u0441. \u0418\u0434\u0438 \u0437\u0430 \u043D\u0438\u043C\xBB.", [["inst", "swamp"]], [1200, 220, { n_amber: 1 }], { main: 1, after: "n7" });
Q("n9", "guild", 10, "\u041A\u0442\u043E \u044F \u0442\u0435\u043F\u0435\u0440\u044C", "\xAB\u0414\u0435\u0441\u044F\u0442\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C? \u0413\u043E\u0432\u043E\u0440\u044F\u0442, \u0410\u0440\u043A\u0430\u043D \u0441\u0430\u043C \u0440\u0435\u0448\u0430\u0435\u0442, \u043A\u0435\u043C \u0442\u0435\u0431\u0435 \u0431\u044B\u0442\u044C. \u041F\u043E\u0434\u0443\u043C\u0430\u0439 \u0445\u043E\u0440\u043E\u0448\u043E, \u043D\u0430\u0437\u0430\u0434 \u043D\u0435 \u043E\u0442\u044B\u0433\u0440\u0430\u0435\u0448\u044C\xBB.", [["do", "class", 1]], [900, 250, { p_xp: 1 }], { main: 1, after: "n8" });
Q("n10", "guild", 13, "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0437\u0430 \u043B\u0435\u0441\u043E\u043C", "\xAB\u0413\u043E\u0431\u043B\u0438\u043D\u044B \u043D\u0435 \u0432\u043E\u044E\u044E\u0442 \u043F\u0440\u043E\u0441\u0442\u043E \u0442\u0430\u043A. \u041A\u0442\u043E-\u0442\u043E \u0438\u0445 \u0441\u043E\u0431\u0440\u0430\u043B\xBB.", [["kill", "goblin", 15], ["inst", "camp"]], [2200, 420, { c_red: 1 }], { main: 1, after: "n9" });
Q("n11", "guild", 15, "\u0422\u0435\u043D\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0435", "\xAB\u0422\u0435\u043D\u0435\u0432\u0430\u044F \u0441\u0442\u0430\u044F \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C. \u0412\u043E\u0436\u0430\u043A \u2014 \u0442\u043E\u0442 \u0441\u0430\u043C\u044B\u0439. \u0418\u043B\u0438 \u0435\u0433\u043E \u0441\u044B\u043D. \u041D\u0430\u043C \u043E\u0442 \u044D\u0442\u043E\u0433\u043E \u043D\u0435 \u043B\u0435\u0433\u0447\u0435\xBB.", [["kill", "swolf", 14], ["inst", "den"]], [2800, 520, { h_hood: 1 }], { main: 1, after: "n10" });
Q("n12", "guild", 18, "\u0413\u043E\u043B\u043E\u0441 \u0437\u0430 \u0434\u0432\u0435\u0440\u044C\u044E", "\xAB\u0412 \u043A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u043F\u0440\u043E\u043F\u0430\u043B\u0438 \u0442\u0440\u043E\u0435. \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043F\u0438\u0441\u0430\u043B: \u201E\u0442\u0430\u043C \u043A\u0442\u043E-\u0442\u043E \u0441\u043C\u0435\u0451\u0442\u0441\u044F\u201C. \u0421\u0430\u043C \u0441\u043C\u0435\u044F\u043B\u0441\u044F, \u0434\u0443\u0440\u0430\u043A\xBB.", [["inst", "sewer"]], [3600, 700, { r_fate: 1 }], { main: 1, after: "n11" });
Q("n13", "guild", 20, "\u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0443\u0442\u044C", "\xAB\u0414\u0432\u0430\u0434\u0446\u0430\u0442\u044B\u0439. \u0422\u0435\u043F\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u0430\u0441\u0441. \u0423 \u0432\u0441\u0435\u0445 \u043E\u043D \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0439 \u043D\u0430 \u0432\u044B\u0431\u043E\u0440 \u2014 \u0440\u0430\u0437\u043D\u044B\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u044B\xBB.", [["do", "sub", 1]], [3e3, 600, { p_xp: 2 }], { main: 1, after: "n12" });
Q("n14", "brun", 22, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0432\u043E\u0436\u0430\u043A", "\xAB\u041C\u044B \u043E\u0445\u043E\u0442\u0438\u043C\u0441\u044F \u043D\u0430 \u043D\u0438\u0445 \u0432\u0435\u043A\u0430\u043C\u0438. \u0410 \u043D\u0430\u0434\u043E \u0431\u044B\u043B\u043E \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C. \u0421\u0434\u0435\u043B\u0430\u0439 \u0442\u043E, \u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043C\u043E\u0433\u043B\u0438 \u043C\u044B\xBB.", [["inst", "pack"]], [6500, 1200, { f_rune: 1 }], { main: 1, after: "n13" });
Q("n15", "brun", 28, "\u0420\u0430\u0437\u043E\u0440\u0432\u0430\u0442\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440", "\xAB\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044C\u0435 \u043D\u0435 \u0441\u0430\u043C\u043E \u043F\u0440\u0438\u0448\u043B\u043E. \u0423 \u043D\u0435\u0433\u043E \u0435\u0441\u0442\u044C \u0445\u043E\u0437\u044F\u0438\u043D, \u0438 \u044F \u0437\u043D\u0430\u044E, \u0433\u0434\u0435 \u0443 \u043D\u0435\u0433\u043E \u0434\u0432\u0435\u0440\u044C\xBB.", [["inst", "demon"]], [12e3, 3e3, { p_hp3: 5 }], { main: 1, after: "n14" });
var kq = (id, by, lv, n, d, mob, c, xp, m, it) => Q(id, by, lv, n, d, [["kill", mob, c]], [xp, m, it]);
var gq = (id, by, lv, n, d, item, c, xp, m, it) => Q(id, by, lv, n, d, [["get", item, c]], [xp, m, it]);
gq("s1", "cook", 2, "\u0422\u0451\u043F\u043B\u044B\u0435 \u0432\u0430\u0440\u0435\u0436\u043A\u0438", "\xAB\u0417\u0438\u043C\u0430 \u0441\u043A\u043E\u0440\u043E. \u041D\u0443 \u0438 \u0447\u0442\u043E, \u0447\u0442\u043E \u0442\u0443\u0442 \u0432\u0441\u0435\u0433\u0434\u0430 \u043B\u0435\u0442\u043E? \u041C\u0435\u0445 \u043D\u0435\u0441\u0438\xBB.", "m_fur", 8, 200, 34, { n_scarf: 1 });
kq("s2", "brun", 4, "\u041A\u0440\u044B\u043B\u044C\u044F \u0432 \u0442\u0435\u043C\u043D\u043E\u0442\u0435", "\xAB\u041C\u044B\u0448\u0438 \u0432 \u0440\u0443\u0434\u043D\u0438\u043A\u0435. \u0411\u043E\u043B\u044C\u0448\u0438\u0435. \u041D\u0430\u0441\u0442\u0443\u043F\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F: \u043B\u0435\u0442\u0430\u044E\u0442\xBB.", "bat", 10, 420, 55, { p_hp1: 4 });
gq("s3", "bard", 5, "\u041A\u043E\u0440\u0435\u043D\u044C, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u043B\u0447\u0438\u0442", "\xAB\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u043A\u043E\u0440\u0435\u043D\u044C \u043C\u0430\u043D\u0434\u0440\u0430\u0433\u043E\u0440\u044B. \u0414\u043B\u044F \u043F\u0435\u0441\u043D\u0438. \u041D\u0435 \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0439\xBB.", "m_root", 8, 560, 80, { p_mp1: 4 });
kq("s4", "brun", 7, "\u0412\u043E\u0441\u0435\u043C\u044C \u043D\u043E\u0433", "\xAB\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043D\u043E\u0433 \u0443 \u0434\u0435\u0441\u044F\u0442\u0438 \u043F\u0430\u0443\u043A\u043E\u0432? \u041F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E: \u043D\u043E\u043B\u044C, \u043A\u043E\u0433\u0434\u0430 \u0442\u044B \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0448\u044C\xBB.", "spider", 10, 780, 110, { g_leather: 1 });
Q("s5", "bard", 3, "\u041A\u0430\u043C\u0435\u043D\u044C \u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0435", "\xAB\u041D\u0430 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0442\u0440\u0430\u043A\u0442\u0435 \u0441\u0442\u043E\u0438\u0442 \u043A\u0430\u043C\u0435\u043D\u044C. \u0414\u043E\u0442\u0440\u043E\u043D\u044C\u0441\u044F. \u042F \u0441\u043A\u0430\u0436\u0443, \u0447\u0442\u043E \u043F\u043E\u0447\u0443\u0432\u0441\u0442\u0432\u043E\u0432\u0430\u043B\xBB.", [["go", "arkanum", 104, -159, 7]], [380, 40, { c_travel: 1 }]);
Q("s6", "bard", 6, "\u0414\u0435\u0440\u0435\u0432\u043D\u044F \u0443 \u0434\u043E\u0440\u043E\u0433\u0438", "\xAB\u0422\u0430\u043C \u0442\u0440\u0430\u043A\u0442\u0438\u0440, \u0433\u0434\u0435 \u043D\u0430\u043B\u0438\u0432\u0430\u044E\u0442 \u0447\u0435\u0441\u0442\u043D\u043E. \u0414\u043E\u0439\u0434\u0438 \u0438 \u0432\u0435\u0440\u043D\u0438\u0441\u044C \u0442\u0440\u0435\u0437\u0432\u044B\u043C\xBB.", [["go", "arkanum", -99, -186, 9]], [520, 60, { food_soup: 3 }]);
kq("s7", "brun", 9, "\u041A\u0438\u0441\u043B\u044B\u0439 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440", "\xAB\u0421\u043B\u0438\u0437\u044C \u0440\u0430\u0437\u044A\u0435\u043B\u0430 \u043C\u043D\u0435 \u0441\u0430\u043F\u043E\u0433. \u041B\u0435\u0432\u044B\u0439. \u042D\u0442\u043E \u043B\u0438\u0447\u043D\u043E\u0435\xBB.", "bslime", 8, 900, 130, { f_light: 1 });
gq("s8", "cook", 8, "\u0421\u0443\u043F \u0438\u0437 \u0442\u043E\u0433\u043E, \u0447\u0442\u043E \u0431\u044B\u043B\u043E", "\xAB\u041C\u044F\u0442\u044B, \u043C\u044F\u0442\u044B \u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u043C\u044F\u0442\u044B\xBB.", "h_mint", 10, 760, 100, { food_soup: 5 });
kq("s9", "brun", 10, "\u0414\u0435\u0440\u0435\u0432\u044C\u044F \u0445\u043E\u0434\u044F\u0442", "\xAB\u041B\u0435\u0441\u043D\u0438\u043A \u043A\u043B\u044F\u043D\u0451\u0442\u0441\u044F, \u0447\u0442\u043E \u0440\u043E\u0449\u0430 \u043F\u0435\u0440\u0435\u0435\u0445\u0430\u043B\u0430. \u0412\u0435\u0440\u043D\u0438 \u043D\u0430 \u043C\u0435\u0441\u0442\u043E\xBB.", "treant", 8, 1300, 190, { h_feather: 1 });
gq("s10", "guild", 11, "\u0423\u0448\u0438 \u043F\u043E \u0432\u0435\u0441\u0443", "\xAB\u0413\u0438\u043B\u044C\u0434\u0438\u044F \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0433\u043E\u0431\u043B\u0438\u043D\u0441\u043A\u0438\u0435 \u0443\u0448\u0438. \u041F\u043E\u0447\u0435\u043C\u0443 \u0443\u0448\u0438? \u041F\u043E\u0442\u043E\u043C\u0443 \u0447\u0442\u043E \u0442\u0430\u043A \u0437\u0430\u0432\u0435\u0434\u0435\u043D\u043E\xBB.", "m_ear", 14, 1500, 260, { p_hp2: 3 });
kq("s11", "brun", 14, "\u0427\u0435\u0441\u0442\u043D\u044B\u0439 \u0440\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A", "\xAB\u0427\u0435\u0441\u0442\u043D\u044B\u0445 \u0440\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A\u043E\u0432 \u043D\u0435 \u0431\u044B\u0432\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0434\u0435\u0441\u044F\u0442\u0435\u0440\u044B\u0445\xBB.", "bandit", 12, 2100, 380, { r_silver: 1 });
kq("s12", "brun", 16, "\u0410\u0442\u0430\u043C\u0430\u043D", "\xAB\u0411\u0435\u0437 \u0430\u0442\u0430\u043C\u0430\u043D\u0430 \u0448\u0430\u0439\u043A\u0430 \u2014 \u043F\u0440\u043E\u0441\u0442\u043E \u0433\u0440\u0443\u0441\u0442\u043D\u044B\u0435 \u043B\u044E\u0434\u0438 \u0432 \u043B\u0435\u0441\u0443\xBB.", "banditB", 2, 2400, 460, { p_str: 3 });
kq("s13", "bard", 16, "\u041A\u0442\u043E \u043D\u0435 \u0443\u0448\u0451\u043B", "\xAB\u041D\u0430 \u043F\u043E\u043B\u0435 \u0431\u0438\u0442\u0432\u044B \u0434\u043E \u0441\u0438\u0445 \u043F\u043E\u0440 \u0441\u0440\u0430\u0436\u0430\u044E\u0442\u0441\u044F. \u0423\u0436\u0435 \u0431\u0435\u0437 \u0442\u0435\u043B. \u0414\u0430\u0439 \u0438\u043C \u043E\u0442\u0434\u043E\u0445\u043D\u0443\u0442\u044C\xBB.", "wisp", 14, 2500, 420, { n_moon: 1 });
gq("s14", "cook", 12, "\u0428\u0451\u043B\u043A\u043E\u0432\u044B\u0435 \u0437\u0430\u043D\u0430\u0432\u0435\u0441\u043A\u0438", "\xAB\u0412\u043E\u0441\u0435\u043C\u044C \u043C\u043E\u0442\u043A\u043E\u0432 \u043F\u0430\u0443\u0447\u044C\u0435\u0433\u043E \u0448\u0451\u043B\u043A\u0430. \u0414\u0430, \u0437\u0430\u043D\u0430\u0432\u0435\u0441\u043A\u0438. \u0414\u0430, \u0438\u0437 \u043F\u0430\u0443\u043A\u043E\u0432\xBB.", "m_silk", 8, 1700, 300, { p_def: 3 });
gq("s15", "bard", 14, "\u041B\u0443\u043D\u043D\u0438\u043A", "\xAB\u041E\u043D \u0446\u0432\u0435\u0442\u0451\u0442 \u0443 \u0432\u043E\u0434\u044B \u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0435\u0440\u043F\u0435\u043B\u0438\u0432\u044B\u0445\xBB.", "h_moon", 8, 1900, 320, { p_xp: 1 });
kq("s16", "brun", 19, "\u041E\u0445\u043E\u0442\u0430 \u043D\u0430 \u043E\u0445\u043E\u0442\u043D\u0438\u043A\u043E\u0432", "\xAB\u041E\u0431\u043E\u0440\u043E\u0442\u0438\u0441\u0442\u044B \u0432\u044B\u0448\u043B\u0438 \u043A \u043B\u044E\u0434\u044F\u043C. \u041C\u044B \u0432\u044B\u0439\u0434\u0435\u043C \u043A \u043D\u0438\u043C\xBB.", "werem", 12, 3800, 700, { p_hp3: 2 });
kq("s17", "brun", 20, "\u041A\u043E\u0433\u0442\u0438 \u0441\u0435\u0441\u0442\u0451\u0440", "\xAB\u041D\u0435 \u0441\u043C\u043E\u0442\u0440\u0438, \u0447\u0442\u043E \u043E\u043D\u0430 \u043C\u0435\u043D\u044C\u0448\u0435. \u041E\u043D\u0430 \u0431\u044B\u0441\u0442\u0440\u0435\u0435\xBB.", "werew", 12, 4e3, 740, { p_spd: 3 });
gq("s18", "brun", 21, "\u041A\u043B\u044B\u043A\u0438 \u0432 \u0443\u043F\u043B\u0430\u0442\u0443", "\xAB\u0421\u0435\u0440\u0435\u0431\u0440\u043E\u043C \u0437\u0430 \u043A\u043B\u044B\u043A. \u041F\u043E \u0432\u0435\u0441\u0443. \u0411\u0435\u0437 \u0442\u043E\u0440\u0433\u0430\xBB.", "m_wfang", 10, 3600, 1100, {});
kq("s19", "bard", 22, "\u041F\u0443\u0441\u0442\u044B\u0435 \u0434\u043E\u0441\u043F\u0435\u0445\u0438", "\xAB\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u0437\u0430\u0431\u0440\u0430\u043B\u043E. \u041F\u0443\u0441\u0442\u043E? \u0412\u043E\u0442 \u0438 \u043C\u043D\u0435 \u043D\u0435 \u043F\u043E \u0441\u0435\u0431\u0435\xBB.", "knight", 8, 4600, 860, { c_star: 1 });
kq("s20", "brun", 25, "\u0420\u043E\u0433\u0430\u0442\u044B\u0435 \u0433\u043E\u0441\u0442\u0438", "\xAB\u0411\u0435\u0441\u044B. \u0417\u043D\u0430\u0447\u0438\u0442, \u0434\u0432\u0435\u0440\u044C \u0433\u0434\u0435-\u0442\u043E \u043F\u0440\u0438\u043E\u0442\u043A\u0440\u044B\u0442\u0430\xBB.", "imp", 14, 6400, 1200, { g_claw: 1 });
Q("s21", "guild", 12, "\u0411\u0430\u0448\u043D\u044F \u0421\u0443\u0434\u044C\u0431\u044B", "\xAB\u041F\u044F\u0442\u044C \u044D\u0442\u0430\u0436\u0435\u0439 \u2014 \u0438 \u044F \u043A\u0443\u043F\u043B\u044E \u0442\u0435\u0431\u0435 \u0432\u044B\u043F\u0438\u0442\u044C. \u0414\u0435\u0441\u044F\u0442\u044C \u2014 \u0438 \u0442\u044B \u043C\u043D\u0435\xBB.", [["do", "floor", 5]], [2e3, 400, { p_hp2: 5 }]);
Q("s22", "guild", 14, "\u0421\u0442\u0443\u043F\u0438\u0442\u044C \u043D\u0430 \u0410\u0440\u0435\u043D\u0443", "\xAB\u0412\u044B\u0439\u0434\u0438 \u043F\u0440\u043E\u0442\u0438\u0432 \u0434\u0443\u044D\u0442\u043E\u0432. \u0422\u043E\u043B\u043F\u0430 \u043B\u044E\u0431\u0438\u0442 \u043D\u043E\u0432\u0438\u0447\u043A\u043E\u0432. \u0415\u0441\u0442\u044C\xBB.", [["inst", "arena"]], [2600, 600, { w_champ: 1 }]);
Q("s23", "guild", 19, "\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0441 \u0441\u043E\u0431\u043E\u0439", "\xAB\u0411\u043E\u0433\u0438\u043D\u044F \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0435\u0442 \u043D\u0435 \u0432\u0441\u0435\u0445. \u0422\u0435\u0431\u044F \u2014 \u043F\u043E\u0447\u0435\u043C\u0443-\u0442\u043E \u0434\u0430\xBB.", [["inst", "trial"]], [4200, 900, { m_fate: 1 }]);
Q("s24", "alch", 11, "\u0421\u0430\u0434 \u0432\u044B\u0448\u0435\u043B \u0438\u0437 \u0441\u0435\u0431\u044F", "\xAB\u0421\u0430\u0434 \u0427\u0430\u0440\u043D\u044D\u043B\u044F \u0446\u0432\u0435\u0442\u0451\u0442 \u0437\u0443\u0431\u0430\u043C\u0438. \u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u044B \u0436\u0438\u0432\u044B\u0435 \u0441\u0435\u043C\u0435\u043D\u0430. \u0418 \u0436\u0438\u0432\u043E\u0439 \u0442\u044B\xBB.", [["inst", "garden"]], [1800, 340, { p_mp1: 6, b_robe: 1 }]);
Q("s25", "smith", 4, "\u041F\u0435\u0440\u0432\u0430\u044F \u0437\u0430\u043A\u0430\u043B\u043A\u0430", "\xAB\u041A\u043B\u0438\u043D\u043E\u043A \u043A\u0430\u043A \u0447\u0435\u043B\u043E\u0432\u0435\u043A: \u043F\u043E\u043A\u0430 \u043D\u0435 \u0431\u0438\u043B\u0438 \u2014 \u043D\u0435 \u043F\u043E\u0439\u043C\u0451\u0448\u044C, \u0447\u0435\u0433\u043E \u0441\u0442\u043E\u0438\u0442. \u041D\u0435\u0441\u0438, \u0437\u0430\u043A\u0430\u043B\u0438\u043C\xBB.", [["do", "up", 1]], [300, 40, { o_copper: 6 }]);
Q("s26", "smith", 12, "\u0414\u043E \u043F\u044F\u0442\u0451\u0440\u043A\u0438", "\xAB\u041F\u044F\u0442\u0430\u044F \u0437\u0430\u043A\u0430\u043B\u043A\u0430 \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442 \u0436\u0435\u043B\u0435\u0437\u043E \u043E\u0442 \u043E\u0440\u0443\u0436\u0438\u044F\xBB.", [["do", "up5", 1]], [1500, 300, { o_silver: 4 }]);
Q("s27", "alch", 2, "\u0421\u043E\u0431\u0435\u0440\u0438 \u0438 \u0441\u0432\u0430\u0440\u0438", "\xAB\u0422\u0440\u0430\u0432\u0430 \u0441\u0430\u043C\u0430 \u0432 \u043A\u043E\u0442\u0451\u043B \u043D\u0435 \u043F\u0440\u044B\u0433\u043D\u0435\u0442. \u0421\u0432\u0430\u0440\u0438 \u0445\u043E\u0442\u044C \u0447\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C\xBB.", [["do", "craft", 2]], [260, 30, { p_hp1: 4 }]);
gq("s28", "smith", 9, "\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u0433\u043E\u043B\u043E\u0434", "\xAB\u0413\u043E\u0440\u043D \u043F\u0440\u043E\u0441\u0442\u0430\u0438\u0432\u0430\u0435\u0442. \u0414\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043A\u0443\u0441\u043A\u043E\u0432 \u0436\u0435\u043B\u0435\u0437\u0430\xBB.", "o_iron", 12, 1e3, 200, { f_iron: 1 });
Q("s29", "guild", 3, "\u041D\u0435 \u0432 \u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0443", "\xAB\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0438 \u0441\u0445\u043E\u0434\u0438\u0442\u0435 \u0445\u043E\u0442\u044C \u043D\u0430 \u043A\u0440\u043E\u043B\u0438\u043A\u043E\u0432. \u0412\u043C\u0435\u0441\u0442\u0435 \u0441\u0442\u0440\u0430\u0448\u043D\u0435\u0435. \u0414\u043B\u044F \u043A\u0440\u043E\u043B\u0438\u043A\u043E\u0432\xBB.", [["do", "pkill", 20]], [420, 60, { p_hp1: 5 }]);
Q("s30", "guild", 6, "\u0420\u0443\u043A\u0430 \u0434\u0440\u0443\u0433\u0430", "\xAB\u0414\u043E\u0431\u0430\u0432\u044C \u043A\u043E\u0433\u043E-\u043D\u0438\u0431\u0443\u0434\u044C \u0432 \u0434\u0440\u0443\u0437\u044C\u044F. \u042F \u0432\u043E\u0442 \u0442\u0430\u043A \u0436\u0435\u043D\u0438\u043B\u0441\u044F\xBB.", [["do", "friend", 1]], [300, 50, { x_flow: 1 }]);
Q("s31", "clan", 8, "\u041F\u043E\u0434 \u043E\u0434\u043D\u0438\u043C \u0437\u043D\u0430\u043C\u0435\u043D\u0435\u043C", "\xAB\u041A\u043B\u0430\u043D \u2014 \u044D\u0442\u043E \u043D\u0435 \u0446\u0432\u0435\u0442 \u043F\u043B\u0430\u0449\u0430. \u042D\u0442\u043E \u043A\u0442\u043E \u043F\u0440\u0438\u0434\u0451\u0442, \u0435\u0441\u043B\u0438 \u043F\u043E\u0437\u0432\u0430\u0442\u044C. \u0412\u0441\u0442\u0443\u043F\u0438 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u0439\xBB.", [["do", "clan", 1]], [900, 150, { p_str: 2 }]);
Q("s32", "auc", 7, "\u041F\u0435\u0440\u0432\u0430\u044F \u0441\u0434\u0435\u043B\u043A\u0430", "\xAB\u0412\u044B\u0441\u0442\u0430\u0432\u044C \u0447\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C \u043D\u0430 \u0442\u043E\u0440\u0433\u0438. \u0425\u043E\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0439 \u0441\u0430\u043F\u043E\u0433. \u041E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0441\u0442\u0430\u0440\u044B\u0439 \u0441\u0430\u043F\u043E\u0433\xBB.", [["do", "lot", 1]], [600, 80, {}]);
Q("s33", "train", 5, "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u0443\u043B\u0430\u043A\u043E\u0432", "\xAB\u041F\u043E\u0431\u0435\u0434\u0438 \u043A\u043E\u0433\u043E-\u043D\u0438\u0431\u0443\u0434\u044C \u0432 \u0434\u0443\u044D\u043B\u0438. \u0412\u0435\u0436\u043B\u0438\u0432\u043E\xBB.", [["do", "duel", 1]], [600, 90, { h_band: 1 }]);
Q("s34", "jewel", 16, "\u041F\u0435\u043F\u0435\u043B \u0434\u043B\u044F \u043E\u043F\u0440\u0430\u0432\u044B", "\xAB\u0414\u0443\u0445-\u043F\u0435\u043F\u0435\u043B \u0434\u0430\u0451\u0442 \u0441\u0435\u0440\u0435\u0431\u0440\u0443 \u0433\u043B\u0443\u0431\u0438\u043D\u0443. \u0428\u0435\u0441\u0442\u044C \u0449\u0435\u043F\u043E\u0442\u043E\u043A\xBB.", [["get", "m_ash", 6]], [2200, 380, { r_fate: 1 }]);
Q("s35", "brun", 18, "\u041F\u0430\u0434\u0430\u043B\u044C\u0449\u0438\u043A", "\xAB\u0413\u043E\u0432\u043E\u0440\u044F\u0442, \u0432\u0438\u0434\u0435\u043B\u0438 \u0435\u0433\u043E \u043D\u0430 \u0442\u0440\u0430\u043A\u0442\u0435. \u041E\u0434\u0438\u043D \u043D\u0435 \u0445\u043E\u0434\u0438. \u0414\u0430 \u0438 \u0432\u0434\u0435\u0441\u044F\u0442\u0435\u0440\u043E\u043C \u043F\u043E\u0434\u0443\u043C\u0430\u0439\xBB.", [["kill", "b_padal", 1]], [6e3, 1500, { p_xp: 2 }]);
Q("s36", "bard", 28, "\u0414\u0432\u0430 \u043B\u0438\u0446\u0430", "\xAB\u041E\u0434\u043D\u043E \u043B\u0438\u0446\u043E \u0432\u0440\u0451\u0442, \u0434\u0440\u0443\u0433\u043E\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0432 \u043E\u0431\u0430\xBB.", [["kill", "b_two", 1]], [14e3, 4e3, { m_fate: 3 }]);
Q("s37", "fancy", 10, "\u0425\u043E\u0434\u044F\u0447\u0438\u0439 \u0441\u0443\u043D\u0434\u0443\u043A", "\xAB\u0415\u0441\u043B\u0438 \u0441\u0443\u043D\u0434\u0443\u043A \u0442\u0435\u0431\u0435 \u043F\u043E\u0434\u043C\u0438\u0433\u043D\u0443\u043B \u2014 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0439. \u0411\u0435\u0439\xBB.", [["kill", "mimic", 2]], [1600, 400, { x_patch: 1 }]);
Q("s38", "mage", 13, "\u0427\u0443\u0436\u0438\u0435 \u0441\u043D\u044B", "\xAB\u042F \u0441\u043B\u044B\u0448\u0443 \u0431\u0430\u0448\u043D\u044E \u0432\u043E \u0441\u043D\u0435. \u041F\u043E\u0434\u043D\u0438\u043C\u0438\u0441\u044C \u043D\u0430 \u0432\u043E\u0441\u044C\u043C\u043E\u0439 \u044D\u0442\u0430\u0436 \u0438 \u0441\u043A\u0430\u0436\u0438, \u0447\u0442\u043E \u0442\u0430\u043C \u043F\u0443\u0441\u0442\u043E\xBB.", [["do", "floor", 8]], [2600, 500, { g_mage: 1 }]);
Q("s39", "armor", 17, "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u043E\u0435 \u0436\u0435\u043B\u0435\u0437\u043E", "\xAB\u0421\u0433\u0443\u0441\u0442\u043E\u043A \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u044C\u044F. \u0427\u0435\u0442\u044B\u0440\u0435. \u041D\u0430\u0434\u0435\u043D\u0443 \u043F\u0435\u0440\u0447\u0430\u0442\u043A\u0438 \u0438 \u043D\u0435 \u0431\u0443\u0434\u0443 \u0434\u044B\u0448\u0430\u0442\u044C\xBB.", [["get", "m_curse", 4]], [2900, 700, { b_steel: 1 }]);
Q("s40", "food", 1, "\u041F\u0440\u043E\u0431\u0435\u0436\u043A\u0430 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u0432\u0442\u0440\u0430\u043A\u043E\u043C", "\xAB\u0410\u043F\u043F\u0435\u0442\u0438\u0442 \u043B\u0435\u0436\u0438\u0442 \u0432\u043E\u043D \u0442\u0430\u043C, \u0443 \u0440\u0430\u0437\u0432\u0438\u043B\u043A\u0438. \u0421\u0431\u0435\u0433\u0430\u0439 \u0437\u0430 \u043D\u0438\u043C\xBB.", [["go", "arkanum", -40, -138, 8]], [160, 18, { food_carrot: 2 }]);
Q("c1", "guild", 9, "\u041F\u0438\u0441\u044C\u043C\u043E \u043A \u043C\u043E\u0440\u044E", "\xAB\u041D\u0430 \u043F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435 \u0436\u0434\u0443\u0442 \u043D\u0430\u0448\u0435\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0437\u0430 \u0421\u0442\u0430\u0440\u043E\u0439 \u0440\u043E\u0449\u0435\u0439, \u0441\u043F\u0440\u043E\u0441\u0438 \u0410\u0433\u043D\u0443. \u0421\u043A\u0430\u0436\u0438, \u0447\u0442\u043E \u043E\u0442 \u0421\u0442\u0435\u0444\u0430\u043D\u0430. \u041D\u0435\u0442, \u043B\u0443\u0447\u0448\u0435 \u043D\u0435 \u0433\u043E\u0432\u043E\u0440\u0438\xBB.", [["talk", "agna"]], [900, 120, { p_hp2: 2 }]);
kq("c2", "agna", 10, "\u0411\u043E\u043A\u043E\u043C, \u0431\u043E\u043A\u043E\u043C", "\xAB\u0421\u0435\u0442\u0438 \u0440\u0435\u0436\u0443\u0442. \u0414\u0443\u043C\u0430\u043B\u0430, \u0441\u043E\u0441\u0435\u0434\u0438. \u041E\u043A\u0430\u0437\u0430\u043B\u043E\u0441\u044C, \u043A\u0440\u0430\u0431\u044B. \u041F\u0435\u0440\u0435\u0434 \u0441\u043E\u0441\u0435\u0434\u044F\u043C\u0438 \u0443\u0436\u0435 \u0438\u0437\u0432\u0438\u043D\u0438\u043B\u0430\u0441\u044C\xBB.", "crab", 12, 1500, 220, { r_pearl: 1 });
gq("c3", "agna", 10, "\u0427\u0442\u043E \u0448\u0435\u043F\u0447\u0435\u0442 \u0440\u0430\u043A\u0443\u0448\u043A\u0430", "\xAB\u0421\u043E\u0431\u0435\u0440\u0438 \u0432\u0438\u0442\u044B\u0445, \u0448\u0442\u0443\u043A \u0434\u0435\u0441\u044F\u0442\u044C. \u0421\u0435\u0441\u0442\u0440\u0430 \u0431\u0443\u0441\u044B \u043F\u0440\u043E\u0441\u0438\u0442, \u0430 \u043C\u043D\u0435 \u043E\u0442 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438 \u043D\u0435 \u043E\u0442\u043E\u0439\u0442\u0438\xBB.", "m_shell", 10, 1200, 180, { p_hp2: 3 });
kq("c4", "agna", 12, "\u041D\u0435 \u0442\u0440\u043E\u0433\u0430\u0439, \u0436\u0436\u0451\u0442\u0441\u044F", "\xAB\u041A\u0440\u0430\u0441\u0438\u0432\u044B\u0435, \u0434\u0430. \u0411\u0440\u0430\u0442 \u0442\u043E\u0436\u0435 \u0442\u0430\u043A \u0441\u043A\u0430\u0437\u0430\u043B. \u041C\u0435\u0441\u044F\u0446 \u043B\u043E\u0436\u043A\u0443 \u043B\u0435\u0432\u043E\u0439 \u0434\u0435\u0440\u0436\u0430\u043B\xBB.", "jelly", 12, 1900, 300, { p_def: 2 });
kq("c5", "agna", 14, "\u0427\u0443\u0436\u043E\u0439 \u0444\u043B\u0430\u0433", "\xAB\u0412\u0441\u0442\u0430\u043B\u0438 \u0432 \u0431\u0443\u0445\u0442\u0435, \u0436\u0433\u0443\u0442 \u043A\u043E\u0441\u0442\u0440\u044B, \u0441\u043C\u0435\u044E\u0442\u0441\u044F. \u0421\u043C\u0435\u044F\u0442\u044C\u0441\u044F \u0443 \u043D\u0430\u0441 \u0438 \u0441\u0432\u043E\u0438\u043C \u0435\u0441\u0442\u044C \u043A\u043E\u043C\u0443\xBB.", "pirate", 14, 2500, 420, { h_tri: 1 });
Q("c6", "agna", 15, "\u041A\u0442\u043E \u043A\u043E\u043F\u0430\u0435\u0442 \u043F\u043E \u043D\u043E\u0447\u0430\u043C", "\xAB\u0417\u0430 \u0441\u0442\u0430\u0440\u044B\u043C\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044F\u043C\u0438 \u0435\u0441\u0442\u044C \u0448\u0442\u043E\u043B\u044C\u043D\u044F. \u041D\u0430\u0448\u0438 \u0435\u0451 \u0431\u0440\u043E\u0441\u0438\u043B\u0438, \u0430 \u043A\u0438\u0440\u043A\u0438 \u0441\u0442\u0443\u0447\u0430\u0442. \u0413\u043D\u043E\u043B\u043B\u044B. \u0421\u0445\u043E\u0434\u0438\u0448\u044C?\xBB", [["kill", "pirateB", 1], ["inst", "wreck"]], [3600, 700, { b_sea: 1 }], { after: "c5" });
Q("c7", "agna", 17, "\u0421\u0442\u0430\u0440\u044B\u0439 \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0439", "\xAB\u041F\u0430\u043D\u0446\u0438\u0440\u043D\u0438\u043A. \u0414\u0435\u0434 \u043F\u0440\u043E \u043D\u0435\u0433\u043E \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u043B. \u0414\u0435\u0434 \u0432\u0440\u0430\u043B \u043F\u0440\u043E \u0432\u0441\u0451, \u043A\u0440\u043E\u043C\u0435 \u044D\u0442\u043E\u0433\u043E\xBB.", [["kill", "b_crab", 1]], [5200, 1200, { p_xp: 2 }]);
Q("f1", "guild", 19, "\u0422\u0443\u0434\u0430, \u0433\u0434\u0435 \u0441\u043D\u0435\u0433", "\xAB\u0417\u0430 \u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u043C \u043B\u0435\u0441\u043E\u043C \u0442\u0440\u043E\u043F\u0430 \u0432\u0432\u0435\u0440\u0445. \u041F\u043E\u0433\u043E\u043D\u0449\u0438\u043A\u0438 \u043F\u0440\u043E\u0441\u044F\u0442 \u043F\u043E\u043C\u043E\u0449\u0438, \u0430 \u043E\u043D\u0438 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u0440\u043E\u0441\u044F\u0442. \u0421\u043F\u0440\u043E\u0441\u0438 \u042E\u0440\u0433\u0443. \u0418 \u0448\u0430\u0440\u0444 \u0432\u043E\u0437\u044C\u043C\u0438\xBB.", [["talk", "yurga"]], [2600, 400, { p_hp3: 1 }]);
kq("f2", "yurga", 20, "\u0411\u0435\u043B\u043E\u0435 \u043D\u0430 \u0431\u0435\u043B\u043E\u043C", "\xAB\u0421\u0442\u0430\u044F \u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u0441\u0442\u0430\u0434\u043E\u043C. \u0412\u0438\u0434\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0433\u043B\u0430\u0437\u0430. \u041F\u043E \u0433\u043B\u0430\u0437\u0430\u043C \u0438 \u0431\u0435\u0439\xBB.", "iwolf", 14, 4200, 760, { g_furm: 1 });
gq("f3", "yurga", 21, "\u0426\u0432\u0435\u0442\u043E\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043D\u0435 \u043C\u0451\u0440\u0437\u043D\u0435\u0442", "\xAB\u0421\u043D\u0435\u0436\u043D\u043E\u0446\u0432\u0435\u0442. \u0420\u0430\u0441\u0442\u0451\u0442 \u0443 \u043E\u0437\u0435\u0440\u0430 \u0438 \u043F\u043E\u0434 \u0433\u043B\u044B\u0431\u0430\u043C\u0438. \u0412\u043E\u0441\u0435\u043C\u044C, \u0438 \u0443 \u0434\u0435\u0442\u0435\u0439 \u0441\u043F\u0430\u0434\u0451\u0442 \u0436\u0430\u0440\xBB.", "h_ice", 8, 3800, 640, { p_hp3: 3 });
kq("f4", "yurga", 22, "\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u0441\u0442\u0443\u0436\u0438", "\xAB\u041E\u043D\u0438 \u0431\u044B\u043B\u0438 \u043B\u044E\u0434\u044C\u043C\u0438, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043B\u0435\u0433\u043B\u0438 \u043E\u0442\u0434\u043E\u0445\u043D\u0443\u0442\u044C \u0432 \u0441\u043D\u0435\u0433. \u0422\u0435\u043F\u0435\u0440\u044C \u0437\u043E\u0432\u0443\u0442 \u0434\u0440\u0443\u0433\u0438\u0445\xBB.", "fwisp", 12, 4600, 840, { p_mp1: 5 });
kq("f5", "yurga", 24, "\u0411\u043E\u043B\u044C\u0448\u043E\u0439, \u0431\u0435\u043B\u044B\u0439, \u0437\u043B\u043E\u0439", "\xAB\u0419\u0435\u0442\u0438. \u041D\u0435 \u0434\u0440\u0430\u0437\u043D\u0438. \u0410, \u0442\u044B \u0437\u0430 \u044D\u0442\u0438\u043C \u0438 \u043F\u0440\u0438\u0448\u0451\u043B\xBB.", "yeti", 10, 5600, 1050, { f_ice: 1 });
Q("f6", "yurga", 26, "\u0421\u0442\u0443\u043A \u043F\u043E\u0434\u043E \u043B\u044C\u0434\u043E\u043C", "\xAB\u0421\u0442\u0430\u0440\u0438\u043A\u0438 \u0433\u043E\u0432\u043E\u0440\u044F\u0442: \u0443 \u043B\u0435\u0434\u043D\u0438\u043A\u0430 \u0435\u0441\u0442\u044C \u0441\u0435\u0440\u0434\u0446\u0435. \u041F\u043E\u043A\u0430 \u0441\u0442\u0443\u0447\u0438\u0442 \u0440\u0435\u0434\u043A\u043E, \u0436\u0438\u0432\u0451\u043C. \u041E\u043D\u043E \u0447\u0430\u0441\u0442\u0438\u0442\xBB.", [["kill", "igolem", 8], ["inst", "ice"]], [9e3, 1900, { n_ice: 1 }], { after: "f5" });
Q("f7", "yurga", 28, "\u0421\u0442\u0430\u0440\u0435\u0446", "\xAB\u041E\u043D \u0441\u0442\u0430\u0440\u0448\u0435 \u043F\u0435\u0440\u0435\u0432\u0430\u043B\u0430. \u041C\u044B \u0435\u043C\u0443 \u043A\u043B\u0430\u043D\u044F\u0435\u043C\u0441\u044F. \u0412 \u044D\u0442\u043E\u043C \u0433\u043E\u0434\u0443 \u043F\u043E\u043A\u043B\u043E\u043D\u0430 \u0435\u043C\u0443 \u043C\u0430\u043B\u043E\xBB.", [["kill", "b_yeti", 1]], [12e3, 2600, { b_furc: 1 }]);
Q("d1", "guild", 27, "\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u043F\u0435\u0441\u043E\u043A", "\xAB\u041A\u0430\u0440\u0430\u0432\u0430\u043D \u0432\u044B\u0448\u0435\u043B \u0438\u0437 \u0422\u0438\u0445\u043E\u0433\u043E \u0414\u043E\u043B\u0430 \u0438 \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F. \u0412\u0442\u043E\u0440\u043E\u0439 \u0442\u043E\u0436\u0435. \u0422\u0440\u0435\u0442\u0438\u0439 \u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E \u0432 \u0442\u0432\u043E\u0451\u043C \u043B\u0438\u0446\u0435. \u0421\u043F\u0440\u043E\u0441\u0438 \u0421\u0430\u0444\u0438\u0440\u0430\xBB.", [["talk", "safir"]], [6e3, 900, { p_spd: 3 }]);
kq("d2", "safir", 28, "\u0412\u043E\u0441\u0435\u043C\u044C \u043D\u043E\u0433, \u043E\u0434\u0438\u043D \u0445\u0432\u043E\u0441\u0442", "\xAB\u0413\u043E\u0441\u0442\u044C, \u0442\u0435\u043D\u044C, \u0432\u043E\u0434\u0430. \u0422\u0440\u0438 \u0432\u0435\u0449\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u043C\u0438 \u043C\u044B \u0434\u0435\u043B\u0438\u043C\u0441\u044F. \u0421\u043A\u043E\u0440\u043F\u0438\u043E\u043D\u0430\u043C\u0438 \u043D\u0435 \u0434\u0435\u043B\u0438\u043C\u0441\u044F, \u0437\u0430\u0431\u0438\u0440\u0430\u0439 \u0432\u0441\u0435\u0445\xBB.", "scorp", 14, 9500, 1700, { p_str: 3 });
gq("d3", "safir", 28, "\u041B\u0438\u0441\u0442, \u0447\u0442\u043E \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u043D\u0430 \u0441\u043E\u043B\u043D\u0446\u0435", "\xAB\u0421\u043E\u043B\u043D\u0446\u0435\u043B\u0438\u0441\u0442 \u0441\u0443\u0448\u0430\u0442, \u043F\u043E\u043A\u0430 \u043E\u043D \u043D\u0435 \u043E\u0442\u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F. \u0421\u0435\u043C\u044C \u043B\u0438\u0441\u0442\u044C\u0435\u0432, \u0438 \u044F \u0437\u0430\u0431\u0443\u0434\u0443, \u0447\u0442\u043E \u0442\u044B \u0447\u0443\u0436\u043E\u0439\xBB.", "h_sun", 7, 8800, 1500, { p_xp: 1 });
kq("d4", "safir", 30, "\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u043F\u043B\u0430\u0442\u043A\u0438", "\xAB\u0420\u044B\u0436\u0438\u0439 \u0412\u0435\u0442\u0435\u0440. \u0420\u0430\u043D\u044C\u0448\u0435 \u043E\u043D\u0438 \u0432\u043E\u0437\u0438\u043B\u0438 \u0441\u043E\u043B\u044C. \u041F\u043E\u0442\u043E\u043C \u0440\u0435\u0448\u0438\u043B\u0438, \u0447\u0442\u043E \u043F\u0440\u043E\u0449\u0435 \u0432\u043E\u0437\u0438\u0442\u044C \u0447\u0443\u0436\u0443\u044E\xBB.", "nomad", 16, 11e3, 2100, { h_turb: 1 });
Q("d5", "safir", 33, "\u0420\u0430\u0437\u0433\u043E\u0432\u043E\u0440 \u0441 \u0412\u0435\u0442\u0440\u043E\u043C", "\xAB\u0423 \u043D\u0430\u043B\u0451\u0442\u0447\u0438\u043A\u043E\u0432 \u043E\u0434\u0438\u043D \u0433\u043E\u043B\u043E\u0441. \u0421\u0434\u0435\u043B\u0430\u0439 \u0442\u0430\u043A, \u0447\u0442\u043E\u0431\u044B \u043E\u043D \u0437\u0430\u043C\u043E\u043B\u0447\u0430\u043B\xBB.", [["kill", "nomadB", 2]], [13e3, 2700, { b_dune: 1 }], { after: "d4" });
kq("d6", "safir", 34, "\u0421\u0442\u043E\u0440\u043E\u0436\u0430 \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B", "\xAB\u0418\u0445 \u0437\u0430\u0432\u0435\u0440\u043D\u0443\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u043D\u0438 \u043F\u043E\u043C\u043D\u0438\u043B\u0438 \u043F\u0440\u0438\u043A\u0430\u0437. \u041F\u0440\u0438\u043A\u0430\u0437 \u0434\u0430\u0432\u043D\u043E \u043D\u0438\u043A\u043E\u043C\u0443 \u043D\u0435 \u043D\u0443\u0436\u0435\u043D. \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0438\u0445\xBB.", "mummy", 18, 14500, 2900, { r_sun: 1 });
Q("d7", "safir", 36, "\u0418\u043C\u044F, \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043D\u0435\u0442", "\xAB\u041D\u0430 \u0432\u043E\u0440\u043E\u0442\u0430\u0445 \u0432\u044B\u0431\u0438\u043B\u0438 \u0438\u043C\u044F, \u0430 \u0437\u0430\u043C\u043E\u043A \u0441\u0434\u0435\u043B\u0430\u043B\u0438 \u0438\u0437 \u043A\u0430\u043C\u043D\u044F \u0432 \u0432\u0438\u0434\u0435 \u0441\u0435\u0440\u0434\u0446\u0430. \u0422\u0430\u043A\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435 \u0431\u044C\u0451\u0442\u0441\u044F \u0432 \u0447\u0435\u0440\u0432\u0435. \u0414\u043E\u0431\u0443\u0434\u044C \u0438 \u0432\u043E\u0439\u0434\u0438\xBB.", [["kill", "worm", 1], ["inst", "tomb"]], [22e3, 5200, { n_scar: 1, q_heart: 1 }], { after: "d6" });
Q("d9", "safir", 38, "\u0413\u0443\u043B \u043F\u043E\u0434 \u043F\u0435\u0441\u043A\u043E\u043C", "\xAB\u041F\u0440\u0438\u043B\u043E\u0436\u0438 \u0443\u0445\u043E. \u0421\u043B\u044B\u0448\u0438\u0448\u044C? \u042D\u0442\u043E \u043D\u0435 \u0432\u0435\u0442\u0435\u0440. \u042D\u0442\u043E \u043E\u043D\u0438 \u0441\u0442\u0440\u043E\u044F\u0442\xBB.", [["kill", "ant", 10], ["inst", "hive"]], [26e3, 6400, { p_xp: 3 }], { after: "d7" });
Q("d8", "safir", 37, "\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043C\u0430\u0442\u044C", "\xAB\u041E\u043D\u0430 \u0441\u043F\u0438\u0442 \u043F\u043E\u0434 \u0433\u0440\u0435\u0431\u043D\u0435\u043C. \u041C\u044B \u0445\u043E\u0434\u0438\u043C \u0442\u0438\u0445\u043E. \u0422\u044B \u0442\u0438\u0445\u043E \u043D\u0435 \u0443\u043C\u0435\u0435\u0448\u044C, \u044F \u0432\u0438\u0434\u0435\u043B\xBB.", [["kill", "b_scorp", 1]], [24e3, 6e3, { p_xp: 3 }]);
var DAILY = [["\u041E\u0445\u043E\u0442\u0430 \u0434\u043D\u044F", "kill", null, 25], ["\u0414\u043E\u0431\u044B\u0447\u0430 \u0434\u043D\u044F", "do", "gather", 15], ["\u0418\u043D\u0441\u0442\u0430\u043D\u0441 \u0434\u043D\u044F", "do", "inst", 1], ["\u0412\u043C\u0435\u0441\u0442\u0435 \u0432\u0435\u0441\u0435\u043B\u0435\u0435", "do", "pkill", 30], ["\u0411\u0430\u0448\u043D\u044F \u0437\u043E\u0432\u0451\u0442", "do", "floor", 3], ["\u0421\u043F\u0430\u0440\u0440\u0438\u043D\u0433", "do", "duel", 1], ["\u041A\u043E\u0442\u0451\u043B \u043A\u0438\u043F\u0438\u0442", "do", "craft", 4], ["\u041A\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u0432\u043A\u043B\u0430\u0434", "do", "cpt", 50]];
var EVENTS = [{ id: "xp", n: "\u0411\u043B\u0430\u0433\u043E\u0441\u043B\u043E\u0432\u0435\u043D\u0438\u0435 \u0410\u0444\u043E\u043D\u0435\u0441\u044B", d: "\u041E\u043F\u044B\u0442 +50% \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442", t: 600, xp: 0.5 }, { id: "loot", n: "\u0429\u0435\u0434\u0440\u044B\u0439 \u0434\u0435\u043D\u044C", d: "\u0414\u043E\u0431\u044B\u0447\u0430 +60% \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442", t: 600, loot: 0.6 }, { id: "moon", n: "\u0411\u0430\u0433\u0440\u043E\u0432\u0430\u044F \u043B\u0443\u043D\u0430", d: "\u0412\u0440\u0430\u0433\u0438 \u0441\u0438\u043B\u044C\u043D\u0435\u0435, \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435", t: 600, xp: 1, loot: 0.5, hard: 0.35 }];
var RIGHTS = { inv: "\u0437\u0432\u0430\u0442\u044C \u0432 \u043A\u043B\u0430\u043D", kick: "\u0438\u0441\u043A\u043B\u044E\u0447\u0430\u0442\u044C", bank: "\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043A\u0430\u0437\u043D\u044B", desc: "\u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", roles: "\u043D\u0430\u0437\u043D\u0430\u0447\u0430\u0442\u044C \u0440\u043E\u043B\u0438", duty: "\u0434\u0430\u0432\u0430\u0442\u044C \u043F\u043E\u0440\u0443\u0447\u0435\u043D\u0438\u044F", build: "\u0443\u043B\u0443\u0447\u0448\u0430\u0442\u044C \u043A\u043B\u0430\u043D", war: "\u043E\u0431\u044A\u044F\u0432\u043B\u044F\u0442\u044C \u0432\u043E\u0439\u043D\u0443" };
var ROLES = [
  { id: "head", n: "\u0413\u043B\u0430\u0432\u0430", ic: "crown", r: ["inv", "kick", "bank", "desc", "roles", "duty", "build", "war"], d: "\u041E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0437\u0430 \u0432\u0441\u0451 \u0438 \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u0437\u0430 \u043F\u043E\u0433\u043E\u0434\u0443", fix: 1 },
  { id: "vice", n: "\u041F\u0440\u0430\u0432\u0430\u044F \u0440\u0443\u043A\u0430", ic: "hand", r: ["inv", "kick", "bank", "desc", "roles", "duty", "build"], d: "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0433\u043B\u0430\u0432\u0443", duty: ["cpt", 60] },
  { id: "war", n: "\u0412\u043E\u0435\u0432\u043E\u0434\u0430", ic: "sword", r: ["inv", "duty", "war"], d: "\u0412\u043E\u0434\u0438\u0442 \u043A\u043B\u0430\u043D \u0432 \u0438\u043D\u0441\u0442\u0430\u043D\u0441\u044B \u0438 \u043D\u0430 \u0431\u043E\u0441\u0441\u043E\u0432", duty: ["inst", 3] },
  { id: "gold", n: "\u041A\u0430\u0437\u043D\u0430\u0447\u0435\u0439", ic: "coin", r: ["bank", "build"], d: "\u0421\u043B\u0435\u0434\u0438\u0442 \u0437\u0430 \u043A\u0430\u0437\u043D\u043E\u0439 \u0438 \u043F\u043E\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0435\u0451", duty: ["gold", 300] },
  { id: "rec", n: "\u0412\u0435\u0440\u0431\u043E\u0432\u0449\u0438\u043A", ic: "horn", r: ["inv"], d: "\u041D\u0430\u0445\u043E\u0434\u0438\u0442 \u043D\u043E\u0432\u044B\u0445 \u043B\u044E\u0434\u0435\u0439", duty: ["chat", 15] },
  { id: "smith", n: "\u041C\u0430\u0441\u0442\u0435\u0440\u043E\u0432\u043E\u0439", ic: "hammer", r: [], d: "\u0414\u043E\u0431\u044B\u0432\u0430\u0435\u0442 \u0438 \u043C\u0430\u0441\u0442\u0435\u0440\u0438\u0442", duty: ["gather", 30] },
  { id: "scout", n: "\u0420\u0430\u0437\u0432\u0435\u0434\u0447\u0438\u043A", ic: "eye", r: [], d: "\u0425\u043E\u0434\u0438\u0442 \u0434\u0430\u043B\u0435\u043A\u043E \u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442", duty: ["walk", 4e3] },
  { id: "fight", n: "\u0411\u043E\u0435\u0446 \u043A\u043B\u0430\u043D\u0430", ic: "fist", r: [], d: "\u0421\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0437\u043D\u0430\u043C\u044F", duty: ["kill", 80] },
  { id: "new", n: "\u041D\u043E\u0432\u043E\u0431\u0440\u0430\u043D\u0435\u0446", ic: "leaf", r: [], d: "\u041F\u0440\u0438\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u0435\u0442\u0441\u044F", duty: ["kill", 30] }
];
var DUTYN = { kill: "\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0432\u0440\u0430\u0433\u043E\u0432", inst: "\u043F\u0440\u043E\u0439\u0442\u0438 \u0438\u043D\u0441\u0442\u0430\u043D\u0441\u044B", gold: "\u0432\u043D\u0435\u0441\u0442\u0438 \u043C\u0435\u0434\u044F\u043A\u043E\u0432 \u0432 \u043A\u0430\u0437\u043D\u0443", gather: "\u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0442\u0440\u0430\u0432 \u0438 \u0440\u0443\u0434\u044B", walk: "\u043F\u0440\u043E\u0439\u0442\u0438 \u043C\u0435\u0442\u0440\u043E\u0432", chat: "\u043D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0432 \u0447\u0430\u0442 \u043A\u043B\u0430\u043D\u0430", cpt: "\u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043E\u0447\u043A\u043E\u0432 \u043A\u043B\u0430\u043D\u0430", craft: "\u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0432\u0435\u0449\u0435\u0439", duel: "\u0432\u044B\u0438\u0433\u0440\u0430\u0442\u044C \u0434\u0443\u044D\u043B\u0438" };
var CLAN_COST = 500;
var CLAN_MAX = (l) => 20 + l * 5;
var clanNeed = (l) => 400 * l * l;
var clanUp = (l) => 1e3 * l * l;
var CLAN_BUFF = (l) => ({ xp: 0.02 * l, coin: 0.02 * l, dmg: 8e-3 * l });
var ACH = [["k100", "\u0413\u0440\u043E\u0437\u0430 \u043F\u043E\u043B\u0435\u0439", "\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C 100 \u0432\u0440\u0430\u0433\u043E\u0432", (s2) => s2.kills >= 100], ["k1000", "\u0411\u0435\u0434\u0441\u0442\u0432\u0438\u0435", "\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C 1000 \u0432\u0440\u0430\u0433\u043E\u0432", (s2) => s2.kills >= 1e3], ["d1", "\u041F\u0435\u0440\u0432\u0430\u044F \u0441\u043C\u0435\u0440\u0442\u044C", "\u0432\u043E\u0437\u0440\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u0432\u043F\u0435\u0440\u0432\u044B\u0435", (s2) => s2.deaths >= 1], ["d20", "\u0411\u0435\u0441\u0441\u043C\u0435\u0440\u0442\u043D\u044B\u0439", "\u0443\u043C\u0435\u0440\u0435\u0442\u044C 20 \u0440\u0430\u0437", (s2) => s2.deaths >= 20], ["solo", "\u0421\u043E\u043B\u043E \u041B\u0435\u0432\u0435\u043B\u0438\u043D\u0433", "\u043F\u0440\u043E\u0439\u0442\u0438 \u0438\u043D\u0441\u0442\u0430\u043D\u0441 \u0432 \u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0443", (s2) => s2.soloInst >= 1], ["i10", "\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u0436\u0438\u0442\u0435\u043B\u044C", "\u043F\u0440\u043E\u0439\u0442\u0438 10 \u0438\u043D\u0441\u0442\u0430\u043D\u0441\u043E\u0432", (s2) => s2.insts >= 10], ["i50", "\u0425\u043E\u0437\u044F\u0438\u043D \u0433\u043B\u0443\u0431\u0438\u043D", "\u043F\u0440\u043E\u0439\u0442\u0438 50 \u0438\u043D\u0441\u0442\u0430\u043D\u0441\u043E\u0432", (s2) => s2.insts >= 50], ["l10", "\u0412\u044B\u0431\u043E\u0440 \u0441\u0434\u0435\u043B\u0430\u043D", "\u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043A\u043B\u0430\u0441\u0441", (s2) => s2.lvl >= 10], ["l20", "\u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0443\u0442\u044C", "\u0434\u043E\u0441\u0442\u0438\u0447\u044C 20 \u0443\u0440\u043E\u0432\u043D\u044F", (s2) => s2.lvl >= 20], ["l30", "\u0413\u0440\u0430\u043D\u0434-\u043C\u0430\u0441\u0442\u0435\u0440", "\u0434\u043E\u0441\u0442\u0438\u0447\u044C 30 \u0443\u0440\u043E\u0432\u043D\u044F", (s2) => s2.lvl >= 30], ["l40", "\u041F\u0440\u0435\u0434\u0435\u043B", "\u0434\u043E\u0441\u0442\u0438\u0447\u044C 40 \u0443\u0440\u043E\u0432\u043D\u044F", (s2) => s2.lvl >= 40], ["q20", "\u0411\u0435\u0437\u043E\u0442\u043A\u0430\u0437\u043D\u044B\u0439", "\u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C 20 \u0437\u0430\u0434\u0430\u043D\u0438\u0439", (s2) => s2.quests >= 20], ["t10", "\u0414\u0435\u0441\u044F\u0442\u044B\u0439 \u044D\u0442\u0430\u0436", "\u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 10 \u044D\u0442\u0430\u0436 \u0411\u0430\u0448\u043D\u0438", (s2) => s2.floor >= 10], ["t25", "\u0412\u044B\u0448\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\u0432", "\u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 25 \u044D\u0442\u0430\u0436 \u0411\u0430\u0448\u043D\u0438", (s2) => s2.floor >= 25], ["p10", "\u041B\u044E\u0431\u0438\u043C\u0435\u0446 \u0442\u043E\u043B\u043F\u044B", "\u0432\u044B\u0438\u0433\u0440\u0430\u0442\u044C 10 \u0434\u0443\u044D\u043B\u0435\u0439", (s2) => s2.pvpw >= 10], ["g100", "\u0421\u043E\u0431\u0438\u0440\u0430\u0442\u0435\u043B\u044C", "\u0441\u043E\u0431\u0440\u0430\u0442\u044C 100 \u0442\u0440\u0430\u0432 \u0438 \u0440\u0443\u0434", (s2) => s2.gather >= 100], ["c1", "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0435\u043B\u043E\u0432\u0435\u043A", "\u043D\u0430\u043A\u043E\u043F\u0438\u0442\u044C \u0437\u043E\u043B\u043E\u0442\u0443\u044E \u043C\u043E\u043D\u0435\u0442\u0443", (s2) => s2.coins >= 1e4], ["wb", "\u0423\u0431\u0438\u0439\u0446\u0430 \u0432\u0435\u043B\u0438\u043A\u0438\u0445", "\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u043C\u0438\u0440\u043E\u0432\u043E\u0433\u043E \u0431\u043E\u0441\u0441\u0430", (s2) => s2.wb >= 1], ["fr10", "\u0421\u0432\u043E\u0439 \u0447\u0435\u043B\u043E\u0432\u0435\u043A", "\u0437\u0430\u0432\u0435\u0441\u0442\u0438 10 \u0434\u0440\u0443\u0437\u0435\u0439", (s2) => s2.fr >= 10], ["walk", "\u0421\u0430\u043F\u043E\u0433\u0438 \u0441\u0442\u043E\u043F\u0442\u0430\u043D\u044B", "\u043F\u0440\u043E\u0439\u0442\u0438 50 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u043E\u0432", (s2) => s2.walk >= 5e4], ["uniq", "\u041D\u0435 \u0442\u0430\u043A\u043E\u0439, \u043A\u0430\u043A \u0432\u0441\u0435", "\u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u0430\u0441\u0441", (s2) => s2.uniq]];
var EMOTES = [["wave", "\u041F\u0440\u0438\u0432\u0435\u0442", "wave", { t: 2.2 }], ["bow", "\u041F\u043E\u043A\u043B\u043E\u043D", "bow", { t: 2.4 }], ["cheer", "\u0423\u0440\u0430", "cheer", { t: 3 }], ["yes", "\u0414\u0430", "yes", { t: 1.6 }], ["no", "\u041D\u0435\u0442", "no", { t: 1.6 }], ["point", "\u0422\u0443\u0434\u0430", "point", { t: 2 }], ["shrug", "\u041D\u0435 \u0437\u043D\u0430\u044E", "shrug", { t: 2 }], ["headhands", "\u041E \u043D\u0435\u0442", "dizzy", { t: 3.4, b: "gloom" }], ["heart", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E", "bow", { t: 2.4, b: "heart" }], ["sitGround", "\u0421\u0435\u0441\u0442\u044C", "sitGround", {}], ["lieBack", "\u041B\u0435\u0447\u044C", "lieBack", {}], ["stretch", "\u0420\u0430\u0437\u043C\u044F\u0442\u044C\u0441\u044F", "stretch", { t: 3 }], ["flex", "\u0421\u0438\u043B\u0430", "flexUp", { t: 2.4 }], ["think", "\u0414\u0443\u043C\u0430\u044E", "think", { t: 3.4, b: "dots" }], ["lute", "\u041C\u0443\u0437\u044B\u043A\u0430", "lute", { b: "music" }], ["kneel", "\u041D\u0430 \u043A\u043E\u043B\u0435\u043D\u043E", "kneel", {}], ["sitCross", "\u041F\u043E-\u0442\u0443\u0440\u0435\u0446\u043A\u0438", "sitCross", {}], ["sitKnees", "\u041D\u0430 \u043A\u043E\u043B\u0435\u043D\u0438", "sitKnees", {}], ["fixHair", "\u041F\u0440\u0438\u0447\u0451\u0441\u043A\u0430", "fixHair", { t: 2.6 }], ["look", "\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F", "lookAround", { t: 3 }], ["neck", "\u041D\u0435\u043B\u043E\u0432\u043A\u043E", "neckRub", { t: 2.6, b: "sweat" }], ["shout", "\u041A\u043B\u0438\u0447", "shout", { t: 2.2, b: "anger" }], ["heart2", "\u0421\u0435\u0440\u0434\u0435\u0447\u043A\u043E", "heart", { t: 2.6, b: "heart" }], ["read", "\u0427\u0438\u0442\u0430\u0442\u044C", "readStand", {}], ["rage", "\u042F\u0440\u043E\u0441\u0442\u044C", "rage", { t: 2.6, b: "anger" }]];
var FIRSTN = ["\u0425\u0430\u0440\u0443\u0442\u043E", "\u042E\u0438", "\u0421\u043E\u0442\u0430", "\u0410\u043A\u0438\u0440\u0430", "\u0420\u0435\u043D", "\u0425\u0438\u043D\u0430\u0442\u0430", "\u0414\u0430\u0439\u043A\u0438", "\u0410\u043E\u0438", "\u041A\u044D\u043D\u0434\u0437\u0438", "\u041C\u0438\u043A\u043E", "\u0420\u044E\u0438\u0447\u0438", "\u0421\u0430\u043A\u0443\u0440\u0430", "\u0422\u0430\u043A\u0435\u0448\u0438", "\u041D\u0430\u043E", "\u042E\u0442\u043E", "\u042D\u043C\u0438", "\u041A\u0430\u0439\u0442\u043E", "\u041C\u044D\u0439", "\u0418\u0441\u0441\u0435\u0439", "\u0420\u0438\u043D\u0430"];
var LASTN = ["\u0410\u043E\u043A\u0438", "\u0422\u0430\u043D\u0430\u043A\u0430", "\u0421\u0443\u0434\u0437\u0443\u043A\u0438", "\u042F\u043C\u0430\u0434\u0430", "\u041A\u043E\u0431\u0430\u044F\u0441\u0438", "\u041C\u043E\u0440\u0438", "\u041D\u0430\u043A\u0430\u043C\u0443\u0440\u0430", "\u0424\u0443\u0434\u0437\u0438\u0442\u0430", "\u041E\u043A\u0430\u0434\u0430", "\u0425\u0430\u044F\u0441\u0438", "\u041A\u0430\u0442\u043E", "\u0418\u0441\u0438\u0434\u0430", "\u0421\u0430\u0439\u0442\u043E", "\u041A\u0438\u043C\u0443\u0440\u0430", "\u041C\u0430\u0446\u0443\u0434\u0430", "\u0423\u044D\u043D\u043E", "\u041D\u0438\u0441\u0438\u0434\u0430", "\u0422\u0430\u0433\u0430\u0432\u0430"];

// src/net/data3.js
var VAR = {
  strike: [["\u0412\u043E \u0432\u0441\u044E \u0441\u0438\u043B\u0443", "\u0423\u0440\u043E\u043D +30%, \u043E\u0442\u043A\u0430\u0442 \u0434\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C", { mul: 1.3, cd: 1.25 }], ["\u0411\u0435\u0437 \u043F\u0430\u0443\u0437\u044B", "\u041E\u0442\u043A\u0430\u0442 \u221235%, \u0443\u0440\u043E\u043D \u221215%", { mul: 0.85, cd: 0.65 }]],
  dash: [["\u0414\u0430\u043B\u044C\u0448\u0435", "\u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0431\u043E\u043B\u044C\u0448\u0435", (s2) => ({ D: s2.D * 1.5 })], ["\u0427\u0430\u0449\u0435", "\u041E\u0442\u043A\u0430\u0442 \u221235%", { cd: 0.65 }]],
  aoe: [["\u0428\u0438\u0440\u0435", "\u0420\u0430\u0434\u0438\u0443\u0441 +35%", (s2) => ({ r: s2.r * 1.35 })], ["\u0413\u0443\u0449\u0435", "\u0423\u0440\u043E\u043D +30%", { mul: 1.3 }]],
  spin: [["\u0414\u043E\u043B\u044C\u0448\u0435", "\u0415\u0449\u0451 \u0447\u0435\u0442\u044B\u0440\u0435 \u043E\u0431\u043E\u0440\u043E\u0442\u0430", (s2) => ({ n: s2.n + 4 })], ["\u0412\u043E\u0440\u043E\u043D\u043A\u0430", "\u0421\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432", { pullR: 6 }]],
  leap: [["\u041A\u0440\u0430\u0442\u0435\u0440", "\u0420\u0430\u0434\u0438\u0443\u0441 +40%", (s2) => ({ r: s2.r * 1.4 })], ["\u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A", "\u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430, \u0443\u0440\u043E\u043D \u221225%", { charges: 2, mul: 0.75 }]],
  cone: [["\u0414\u0430\u043B\u044C\u0448\u0435", "\u0414\u043B\u0438\u043D\u0430 +40%", (s2) => ({ L: s2.L * 1.4 })], ["\u0416\u0451\u0441\u0442\u0447\u0435", "\u0423\u0440\u043E\u043D +30%", { mul: 1.3 }]],
  proj: [["\u041D\u0430\u0441\u043A\u0432\u043E\u0437\u044C", "\u041B\u0435\u0442\u0438\u0442 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0440\u0430\u0433\u043E\u0432", { pierce: 1 }], ["\u0412\u0437\u0440\u044B\u0432", "\u0412\u0437\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0438", { boom: 2.8 }]],
  rain: [["\u0413\u0443\u0449\u0435", "\u0412 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u0439", (s2) => ({ n: Math.round(s2.n * 1.5) })], ["\u0422\u043E\u0447\u043D\u0435\u0435", "\u041A\u0443\u0447\u043D\u0435\u0435 \u0438 \u0431\u043E\u043B\u044C\u043D\u0435\u0435", (s2) => ({ R: s2.R * 0.55, mul: 1.3 })]],
  zone: [["\u0428\u0438\u0440\u0435", "\u0420\u0430\u0434\u0438\u0443\u0441 +35%", (s2) => ({ r: s2.r * 1.35 })], ["\u0414\u043E\u043B\u044C\u0448\u0435", "\u0414\u0435\u0440\u0436\u0438\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0434\u043E\u043B\u044C\u0448\u0435", (s2) => ({ dur: s2.dur * 1.5 })]],
  beam: [["\u0414\u0430\u043B\u044C\u0448\u0435", "\u0414\u043B\u0438\u043D\u0430 +40%", (s2) => ({ L: s2.L * 1.4 })], ["\u0428\u0438\u0440\u0435", "\u041F\u043E\u043B\u043E\u0441\u0430 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0448\u0438\u0440\u0435", (s2) => ({ w: s2.w * 1.5 })]],
  buff: [["\u0414\u043E\u043B\u044C\u0448\u0435", "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0434\u043E\u043B\u044C\u0448\u0435", (s2) => ({ t: Math.round(s2.t * 1.5) })], ["\u0427\u0430\u0449\u0435", "\u041E\u0442\u043A\u0430\u0442 \u221230%", { cd: 0.7 }]],
  heal: [["\u0429\u0435\u0434\u0440\u0435\u0435", "\u041B\u0435\u0447\u0438\u0442 \u043D\u0430 30% \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { mul: 1.3 }], ["\u0427\u0430\u0449\u0435", "\u041E\u0442\u043A\u0430\u0442 \u221230%", { cd: 0.7 }]],
  blink: [["\u0414\u0430\u043B\u044C\u0448\u0435", "\u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C +40%", (s2) => ({ D: s2.D * 1.4 })], ["\u0414\u0432\u0430\u0436\u0434\u044B", "\u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430, \u0443\u0440\u043E\u043D \u221220%", { charges: 2, mul: 0.8 }]],
  stealth: [["\u0414\u043E\u043B\u044C\u0448\u0435", "\u041D\u0430 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0434\u043E\u043B\u044C\u0448\u0435", (s2) => ({ t: s2.t + 3 })], ["\u0412\u0441\u0435\u043C", "\u0421\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", { party: 1 }]],
  guard: [["\u0414\u043E\u043B\u044C\u0448\u0435", "\u041D\u0430 \u0434\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0434\u043E\u043B\u044C\u0448\u0435", (s2) => ({ t: s2.t + 2 })], ["\u0412\u043E\u0437\u0432\u0440\u0430\u0442", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u0443\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u043E\u0433\u043E", { ret: 0.5 }]],
  orbit: [["\u0428\u0438\u0440\u0435", "\u0420\u0430\u0434\u0438\u0443\u0441 +50%", (s2) => ({ r: s2.r * 1.5 })], ["\u0427\u0430\u0449\u0435", "\u0423\u0434\u0430\u0440\u044B \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0447\u0430\u0449\u0435", (s2) => ({ dt: s2.dt / 1.5 })]]
};
var PATHS = {};
var add = (cls, list) => list.map((a2, i) => {
  const [lv, n, ty, mul, cd, mp, an, ic, c, d, p = {}] = a2, id = cls + "_" + (i + 2);
  SKILLS[id] = { id, w: "class", cls, lv, n, ty, mul, cd, mp, an, ic, c, d, p, v: (VAR[ty] || VAR.strike).map(([x, y, z]) => [x, y, typeof z === "function" ? z(p) : z]) };
  return id;
});
var PT = (id, res, list, trees, main) => {
  const K3 = CLASSES[id];
  SKILLS[K3.sk].cls = id;
  const sk = [K3.sk, ...add(id, list)];
  PATHS[id] = { id, res: { n: res[0], c: res[1], g: res[2], b: res[3], dec: res[4] ?? 5 }, sk, tr: trees.map(([n, d, arch, cn, cd, ce]) => ({ n, d, nodes: [...ARCH[arch], [cn, 1, ce, cd]] })), main };
};
var ARCH = {
  crit: [["\u041C\u0435\u0442\u043A\u0438\u0439 \u0433\u043B\u0430\u0437", 3, { crit: 0.02 }], ["\u0421\u043B\u0430\u0431\u043E\u0435 \u043C\u0435\u0441\u0442\u043E", 3, { critd: 0.08 }], ["\u041F\u043E\u0441\u043B\u0435 \u043A\u0440\u0438\u043A\u043E\u0432", 3, { critcd: 0.15 }], ["\u0420\u0432\u0430\u043D\u0430\u044F \u0440\u0430\u043D\u0430", 2, { cbleed: 1 }]],
  tank: [["\u041A\u0440\u0435\u043F\u043A\u0430\u044F \u043A\u043E\u0441\u0442\u044C", 3, { hp: 0.04 }], ["\u0422\u0432\u0451\u0440\u0434\u0430\u044F \u0440\u0443\u043A\u0430", 3, { def: 0.025 }], ["\u0423\u043F\u043E\u0440", 3, { lowdef: 0.06 }], ["\u0416\u0438\u0432\u0443\u0447\u0435\u0441\u0442\u044C", 2, { fregen: 4e-3 }]],
  sustain: [["\u0427\u0443\u0436\u0430\u044F \u043A\u0440\u043E\u0432\u044C", 3, { leech: 0.012 }], ["\u0417\u0430\u0442\u044F\u043D\u0443\u0432\u0448\u0438\u0435\u0441\u044F \u0440\u0430\u043D\u044B", 3, { fregen: 3e-3 }], ["\u0412\u0442\u043E\u0440\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435", 3, { killheal: 0.02 }], ["\u041A\u0440\u0435\u043F\u043A\u0438\u0439 \u0441\u043E\u043D", 2, { healin: 0.08 }]],
  speed: [["\u041B\u0451\u0433\u043A\u0430\u044F \u043D\u043E\u0433\u0430", 3, { spd: 0.02 }], ["\u0421\u043A\u043E\u0440\u0430\u044F \u0440\u0443\u043A\u0430", 3, { aspd: 0.025 }], ["\u0421 \u0440\u0430\u0437\u0431\u0435\u0433\u0430", 3, { rolldmg: 0.1 }], ["\u0411\u0435\u0437 \u043E\u0434\u044B\u0448\u043A\u0438", 2, { stam: 15 }]],
  burst: [["\u0422\u044F\u0436\u0451\u043B\u0430\u044F \u0440\u0443\u043A\u0430", 3, { dmg: 0.025 }], ["\u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440", 3, { first: 0.15 }], ["\u041D\u0430 \u043F\u043E\u043B\u043D\u0443\u044E", 3, { rsdmg: 0.08 }], ["\u0412\u0434\u043E\u0433\u043E\u043D\u043A\u0443", 2, { echo: 0.06 }]],
  aoe: [["\u0420\u0430\u0437\u043C\u0430\u0445", 3, { area: 0.06 }], ["\u041E\u0441\u043A\u043E\u043B\u043A\u0438", 3, { splash: 0.08 }], ["\u0422\u043E\u043B\u043F\u0430", 3, { crowd: 0.03 }], ["\u041E\u0442\u0434\u0430\u0447\u0430", 2, { stunp: 0.05 }]],
  dot: [["\u0414\u043E\u043B\u0433\u0430\u044F \u0431\u043E\u043B\u044C", 3, { dotd: 0.12 }], ["\u0417\u0430\u043D\u043E\u0437\u0430", 3, { hitdot: 0.05 }], ["\u041F\u043E \u0431\u043E\u043B\u044C\u043D\u043E\u043C\u0443", 3, { dotted: 0.05 }], ["\u0420\u0430\u0437\u044A\u0435\u0434\u0430\u043D\u0438\u0435", 2, { shred: 0.06 }]],
  control: [["\u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u0446\u0435\u043F\u0438", 3, { ctl: 0.1 }], ["\u041F\u043E\u0434\u0441\u0435\u0447\u043A\u0430", 3, { hitslow: 0.06 }], ["\u041F\u043E \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u043C\u0443", 3, { ctled: 0.06 }], ["\u041E\u0433\u043B\u0443\u0448\u0435\u043D\u0438\u0435", 2, { stunp: 0.05 }]],
  support: [["\u0414\u043E\u0431\u0440\u043E\u0435 \u0441\u043B\u043E\u0432\u043E", 3, { pbuff: 0.1 }], ["\u041F\u043B\u0435\u0447\u043E", 3, { aura: 0.02 }], ["\u0429\u0435\u0434\u0440\u043E\u0441\u0442\u044C", 3, { heal: 0.06 }], ["\u041A\u0440\u0443\u0433\u043E\u0432\u0430\u044F \u043F\u043E\u0440\u0443\u043A\u0430", 2, { ahp: 0.03 }]],
  magic: [["\u0427\u0438\u0441\u0442\u0430\u044F \u0441\u0438\u043B\u0430", 3, { mag: 0.03 }], ["\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u043A\u043E\u043B\u043E\u0434\u0435\u0446", 3, { mp: 0.06 }], ["\u0411\u0435\u0433\u043B\u043E\u0435 \u043F\u043B\u0435\u0442\u0435\u043D\u0438\u0435", 3, { cdr: 0.025 }], ["\u042D\u0445\u043E \u0447\u0430\u0440", 2, { echo: 0.06 }]],
  resource: [["\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043D\u0430\u043A\u0430\u043B", 3, { rsg: 0.1 }], ["\u0417\u0430\u043F\u0430\u0441", 3, { rsmax: 8 }], ["\u0421\u0434\u0430\u0447\u0430", 3, { rsback: 0.06 }], ["\u041D\u0430 \u043F\u0438\u043A\u0435", 2, { rspeak: 0.1 }]],
  execute: [["\u0417\u0430\u043F\u0430\u0445 \u043A\u0440\u043E\u0432\u0438", 3, { exec: 0.06 }], ["\u041D\u0435 \u0443\u0439\u0434\u0451\u0448\u044C", 3, { chase: 0.04 }], ["\u0414\u043E\u0431\u0438\u0432\u0430\u043D\u0438\u0435", 3, { killcd: 0.3 }], ["\u0422\u0440\u043E\u0444\u0435\u0439", 2, { killrs: 6 }]],
  solo: [["\u0421\u0430\u043C \u043F\u043E \u0441\u0435\u0431\u0435", 3, { solo: 0.03 }], ["\u041E\u0434\u0438\u043D \u043D\u0430 \u043E\u0434\u0438\u043D", 3, { duelk: 0.04 }], ["\u041D\u0435\u043A\u043E\u043C\u0443 \u043F\u043E\u043C\u043E\u0447\u044C", 3, { lowdef: 0.05 }], ["\u0422\u0438\u0445\u0430\u044F \u0434\u043E\u0431\u044B\u0447\u0430", 2, { luck: 0.05 }]],
  party: [["\u0412\u043C\u0435\u0441\u0442\u0435", 3, { party: 0.025 }], ["\u0427\u0443\u0432\u0441\u0442\u0432\u043E \u0441\u0442\u0440\u043E\u044F", 3, { aura: 0.015 }], ["\u041E\u0431\u0449\u0430\u044F \u0446\u0435\u043B\u044C", 3, { focus: 0.04 }], ["\u0417\u0430 \u0434\u0440\u0443\u0433\u0430", 2, { avenge: 0.1 }]],
  boss: [["\u041A\u0440\u0443\u043F\u043D\u0430\u044F \u0434\u0438\u0447\u044C", 3, { bossd: 0.03 }], ["\u0417\u043D\u0430\u043D\u0438\u0435 \u043F\u043E\u0432\u0430\u0434\u043E\u043A", 3, { bossr: 0.03 }], ["\u0414\u043E\u043B\u0433\u0430\u044F \u043E\u0445\u043E\u0442\u0430", 3, { ramp: 0.01 }], ["\u0421\u0432\u043E\u044F \u0434\u043E\u043B\u044F", 2, { luck: 0.05 }]],
  luck: [["\u0423\u0434\u0430\u0447\u043D\u044B\u0439 \u0434\u0435\u043D\u044C", 3, { luck: 0.04 }], ["\u0427\u0451\u0442\u043D\u044B\u0439 \u0431\u0440\u043E\u0441\u043E\u043A", 3, { crit: 0.02 }], ["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u0441\u0434\u0430\u0447\u0430", 3, { echo: 0.04 }], ["\u041F\u043E\u0434\u043A\u043E\u0432\u0430", 2, { dodgep: 0.02 }]],
  counter: [["\u041E\u0441\u0442\u0440\u044B\u0439 \u0432\u0437\u0433\u043B\u044F\u0434", 3, { counter: 0.1 }], ["\u041F\u0443\u0441\u0442\u043E\u0435 \u043C\u0435\u0441\u0442\u043E", 3, { dodgep: 0.015 }], ["\u041E\u0442\u0432\u0435\u0442", 3, { rolldmg: 0.12 }], ["\u0412\u044B\u0434\u043E\u0445", 2, { rollrs: 6 }]],
  thorns: [["\u0428\u0438\u043F\u044B", 3, { thorn: 0.04 }], ["\u041A\u043E\u043B\u044E\u0447\u0438\u0439 \u043D\u0440\u0430\u0432", 3, { hurtdmg: 0.03 }], ["\u041A\u0440\u0435\u043F\u043A\u0430\u044F \u043A\u043E\u0441\u0442\u044C", 3, { hp: 0.04 }], ["\u0421\u0434\u0430\u0447\u0430", 2, { thorn: 0.06 }]],
  range: [["\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0433\u043B\u0430\u0437", 3, { far: 0.04 }], ["\u041D\u0430\u0442\u044F\u0436\u0435\u043D\u0438\u0435", 3, { chd: 0.08 }], ["\u0421\u0432\u0435\u0436\u0438\u0439 \u0432\u043E\u0437\u0434\u0443\u0445", 3, { spd: 0.015 }], ["\u0412\u0442\u043E\u0440\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B", 2, { echo: 0.06 }]],
  weapon: [["\u041F\u0440\u0438\u0432\u044B\u0447\u043D\u0430\u044F \u0440\u0443\u043A\u043E\u044F\u0442\u044C", 3, { dmg: 0.02 }], ["\u041F\u043B\u0430\u0432\u043D\u0430\u044F \u0441\u0435\u0440\u0438\u044F", 3, { aspd: 0.025 }], ["\u041A\u043E\u043D\u0446\u043E\u0432\u043A\u0430", 3, { fin: 0.1 }], ["\u0417\u0430\u0442\u043E\u0447\u043A\u0430", 2, { shred: 0.06 }]],
  gold: [["\u0417\u0432\u043E\u043D", 3, { coin: 0.06 }], ["\u0422\u043E\u0440\u0433", 3, { price: 0.02 }], ["\u0414\u0435\u043D\u044C\u0433\u0438 \u043A \u0434\u0435\u043D\u044C\u0433\u0430\u043C", 3, { luck: 0.03 }], ["\u0412\u0435\u0441\u043E\u043C\u044B\u0439 \u0434\u043E\u0432\u043E\u0434", 2, { golddmg: 0.05 }]]
};
PT("street", ["\u041A\u0443\u0440\u0430\u0436", "#ffb070", { hit: 3, crit: 5, hurt: 3 }, { dmg: 0.18 }], [
  [12, "\u041B\u0431\u043E\u043C", "strike", 2.6, 7, 6, "headbutt", "fist", "#ffc890", "\u0423\u0434\u0430\u0440 \u0433\u043E\u043B\u043E\u0432\u043E\u0439. \u0413\u043E\u043B\u043E\u0432\u0430 \u0441\u0432\u043E\u044F, \u0436\u0430\u043B\u043A\u043E, \u043D\u043E \u043D\u0430\u0434\u043E.", { rng: 2.2, arc: 1.1, wind: 0.22, st: { stun: 1.2 }, rg: 15 }],
  [15, "\u041F\u0435\u0441\u043E\u043A \u0432 \u0433\u043B\u0430\u0437\u0430", "cone", 1.4, 12, 8, "throwOver", "wind", "#e0c890", "\u0412\u0440\u0430\u0433\u0438 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0441\u043B\u0435\u043F\u043D\u0443\u0442 \u0438 \u0431\u044C\u044E\u0442 \u0441\u043B\u0430\u0431\u0435\u0435.", { L: 5, arc: 1.4, st: { weak: 5, slow: 3 }, rg: 10 }],
  [19, "\u041A\u0430\u0431\u043B\u0443\u043A", "leap", 3, 11, 10, "axeKick", "leap", "#ffa860", "\u041F\u0440\u044B\u0436\u043E\u043A \u0438 \u043F\u044F\u0442\u043A\u043E\u0439 \u0441\u0432\u0435\u0440\u0445\u0443.", { r: 2.6, D: 8, h: 2.4, kb: 4, rc: 25 }],
  [24, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0441\u043B\u043E\u0432\u043E", "strike", 3.4, 14, 8, "upper", "break", "#ff8a4a", "\u0421\u0436\u0438\u0433\u0430\u0435\u0442 \u0432\u0435\u0441\u044C \u043A\u0443\u0440\u0430\u0436 \u0432 \u043E\u0434\u043D\u043E\u043C \u0430\u043F\u043F\u0435\u0440\u043A\u043E\u0442\u0435.", { rng: 2.6, arc: 1.4, wind: 0.3, kb: 14, big: 1, rc: 30, ra: 1.6 }],
  [30, "\u0414\u0440\u0430\u043A\u0430 \u0432 \u043F\u0435\u0440\u0435\u0443\u043B\u043A\u0435", "strike", 0.75, 45, 20, "bigPunch", "multi", "#ffb040", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043A\u0443\u043B\u0430\u043A\u043E\u0432 \u0431\u0435\u0437 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u0412\u0430\u0441 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u044C.", { rng: 3.2, arc: 6.3, n: 20, dt: 0.19, inv: 1, jump: 1, leech: 0.06, ult: 1, seq: ["jab", "cross", "hook", "kick", "bigPunch", "upper"] }]
], [["\u0413\u0440\u044F\u0437\u043D\u044B\u0435 \u043F\u0440\u0438\u0451\u043C\u044B", "\u041E\u0433\u043B\u0443\u0448\u0430\u0442\u044C, \u0441\u043B\u0435\u043F\u0438\u0442\u044C, \u0431\u0438\u0442\u044C \u043B\u0435\u0436\u0430\u0447\u0438\u0445", "control", "\u041D\u0438\u0436\u0435 \u043F\u043E\u044F\u0441\u0430", "\u041F\u043E \u043E\u0433\u043B\u0443\u0448\u0451\u043D\u043D\u044B\u043C \u0438 \u043E\u0441\u043B\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u043C \u0443\u0440\u043E\u043D +35%", { ctled: 0.35 }], ["\u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u043A\u0443\u043B\u0430\u043A\u0438", "\u041C\u0435\u043D\u044C\u0448\u0435 \u0443\u0434\u0430\u0440\u043E\u0432 \u2014 \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0435\u043B\u0430", "burst", "\u041D\u043E\u043A\u0430\u0443\u0442", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043F\u044F\u0442\u044B\u0439 \u0443\u0434\u0430\u0440 \u0432\u0442\u0440\u043E\u0435 \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { fifth: 2 }], ["\u0414\u0443\u0431\u043B\u0451\u043D\u0430\u044F \u0448\u043A\u0443\u0440\u0430", "\u0412\u044B\u0441\u0442\u043E\u044F\u0442\u044C, \u0430 \u043F\u043E\u0442\u043E\u043C \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C", "tank", "\u0415\u0449\u0451 \u043D\u0430 \u043D\u043E\u0433\u0430\u0445", "\u0420\u0430\u0437 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u044B \u043C\u0438\u043D\u0443\u0442\u044B \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 30% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { laststand: 0.3 }]], ["str", "hp"]);
PT("monk", ["\u0426\u0438", "#8fe0ff", { hit: 4, dodge: 20 }, { spd: 0.1, crit: 0.1 }], [
  [12, "\u041B\u0430\u0434\u043E\u043D\u044C \u043F\u0443\u0441\u0442\u043E\u0442\u044B", "cone", 2.2, 6, 6, "palm", "hand", "#a8ecff", "\u0422\u043E\u043B\u0447\u043E\u043A \u0432\u043E\u0437\u0434\u0443\u0445\u043E\u043C \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432.", { L: 6, arc: 1.1, kb: 14, rg: 15 }],
  [15, "\u0428\u0430\u0433 \u0436\u0443\u0440\u0430\u0432\u043B\u044F", "dash", 1.8, 7, 6, "craneStep", "wind", "#d0f6ff", "\u0421\u043A\u043E\u043B\u044C\u0437\u044F\u0449\u0438\u0439 \u0440\u044B\u0432\u043E\u043A \u0441 \u0443\u0434\u0430\u0440\u043E\u043C. \u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430.", { D: 7, w: 1.6, charges: 2, rg: 10 }],
  [19, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0435 \u0441\u043E\u043B\u043D\u0446\u0435", "heal", 1.4, 18, 10, "castUp", "heal", "#ffe8a0", "\u0421\u0436\u0438\u0433\u0430\u0435\u0442 \u0446\u0438 \u0438 \u043B\u0435\u0447\u0438\u0442: \u0447\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043E, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", { r: 7, rc: 20, ra: 1.5 }],
  [24, "\u0421\u0442\u043E \u0432\u043E\u0441\u0435\u043C\u044C \u043F\u0435\u0447\u0430\u0442\u0435\u0439", "strike", 0.55, 16, 12, "palm", "multi", "#7fd8ff", "\u041B\u0430\u0434\u043E\u043D\u0438 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u0437\u0433\u043B\u044F\u0434\u0430.", { rng: 2.6, arc: 1.4, n: 12, dt: 0.1, kb: 0.5, rc: 35, seq: ["palm", "jab", "cross", "palm"] }],
  [30, "\u0414\u0440\u0430\u043A\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0438", "spin", 1.5, 50, 24, "spinTail", "whirl", "#5ad0ff", "\u041F\u043E\u0442\u043E\u043A \u0446\u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0432\u0438\u0445\u0440\u0435\u043C \u0438 \u0434\u0435\u0440\u0436\u0438\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435.", { r: 6, n: 10, dt: 0.22, pullR: 9, inv: 1, ult: 1 }]
], [["\u041F\u0443\u0442\u044C \u0432\u0435\u0442\u0440\u0430", "\u0423\u0445\u043E\u0434\u0438\u0442\u044C \u0438 \u043E\u0442\u0432\u0435\u0447\u0430\u0442\u044C", "counter", "\u041F\u0443\u0441\u0442\u043E\u0439 \u0440\u0443\u043A\u0430\u0432", "\u041F\u043E\u0441\u043B\u0435 \u0443\u0434\u0430\u0447\u043D\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u043A\u0430\u0442\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043D\u0430\u0432\u044B\u043A \u043D\u0435 \u0442\u0440\u0430\u0442\u0438\u0442 \u0446\u0438", { rollfree: 1 }], ["\u041F\u0443\u0442\u044C \u043B\u0430\u0434\u043E\u043D\u0438", "\u0411\u044B\u0441\u0442\u0440\u0435\u0435 \u0438 \u0442\u043E\u0447\u043D\u0435\u0435", "speed", "\u0422\u0440\u0435\u0442\u044C\u044F \u043B\u0430\u0434\u043E\u043D\u044C", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440 \u0441 \u0448\u0430\u043D\u0441\u043E\u043C 20% \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F", { echo: 0.2 }], ["\u041F\u0443\u0442\u044C \u0442\u0438\u0448\u0438\u043D\u044B", "\u041B\u0435\u0447\u0438\u0442\u044C \u0441\u0435\u0431\u044F \u0438 \u0434\u0440\u0443\u0437\u0435\u0439", "support", "\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u0433\u043E\u0440\u044B", "\u041F\u043E\u043B\u043D\u0430\u044F \u0446\u0438 \u043B\u0435\u0447\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0440\u044F\u0434\u043E\u043C \u043D\u0430 2% \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0443", { peakheal: 0.02 }]], ["agi", "str"]);
PT("duo", ["\u0421\u0432\u044F\u0437\u043A\u0430", "#ffd070", { hit: 3, sec: 2 }, { dmg: 0.12, def: 0.08 }], [
  [12, "\u041F\u0440\u0438\u043A\u0440\u043E\u0439!", "buff", 0, 14, 8, "point", "shield2", "#ffe0a0", "\u0429\u0438\u0442 \u043D\u0430 \u0432\u0430\u0441 \u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0433\u043E \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430.", { t: 6, near: 1, shield: 0.18, rg: 10 }],
  [15, "\u041A\u043B\u0435\u0449\u0438", "dash", 2.4, 9, 8, "dashPunch", "dashcut", "#ffd890", "\u0420\u044B\u0432\u043E\u043A \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0440\u0430\u0433\u0430: \u0437\u0430\u0436\u0430\u0442\u044C \u0441 \u0434\u0432\u0443\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.", { D: 9, w: 1.8, st: { mark: 5 }, rg: 15 }],
  [19, "\u041F\u043E\u0434\u0431\u0440\u043E\u0441", "leap", 3.2, 13, 10, "leapSm", "leap", "#ffc860", "\u041F\u0440\u044B\u0436\u043E\u043A \u0441 \u043F\u043B\u0435\u0447\u0430 \u0442\u043E\u0432\u0430\u0440\u0438\u0449\u0430.", { r: 3.2, D: 12, h: 4.5, st: { stun: 0.9 }, rc: 25 }],
  [24, "\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u0444\u0438\u043D\u0430\u043B", "strike", 2.2, 15, 12, "bigPunch", "duo", "#ffb850", "\u0423\u0434\u0430\u0440, \u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u0434\u0432\u043E\u0435.", { rng: 3, arc: 2.2, n: 2, dt: 0.28, kb: 9, rc: 30, ra: 1.3, seq: ["cross", "bigPunch"] }],
  [30, "\u041D\u0435\u043F\u043E\u0431\u0435\u0434\u0438\u043C\u0430\u044F \u043F\u0430\u0440\u0430", "buff", 0, 55, 20, "cheer", "duo", "#fff0a0", "\u041F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0432\u044B \u0438 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043D\u0430 \u0442\u0440\u0435\u0442\u044C.", { t: 15, near: 1, ult: 1, buff: { dmg: 0.35, def: 0.25, spd: 0.15, crit: 0.1 } }]
], [["\u041F\u043B\u0435\u0447\u043E", "\u0411\u0435\u0440\u0435\u0447\u044C \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430", "support", "\u041E\u0434\u043D\u043E \u0434\u044B\u0445\u0430\u043D\u0438\u0435", "\u041B\u0435\u0447\u0435\u043D\u0438\u0435, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043D\u043E\u0435 \u0432\u0430\u043C\u0438, \u043D\u0430\u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u0434\u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0443", { sharehp: 0.5 }], ["\u0422\u0430\u043D\u0434\u0435\u043C", "\u0411\u0438\u0442\u044C \u0442\u0443\u0434\u0430, \u043A\u0443\u0434\u0430 \u0431\u044C\u0451\u0442 \u0434\u0440\u0443\u0433", "party", "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u043D\u043E", "\u041F\u043E \u0446\u0435\u043B\u0438 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430 \u0443\u0440\u043E\u043D +30%", { focus: 0.3 }], ["\u0417\u0430\u043F\u0430\u0441\u043D\u043E\u0439 \u043F\u043B\u0430\u043D", "\u0415\u0441\u043B\u0438 \u0434\u0440\u0443\u0433 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438", "solo", "\u0417\u0430 \u0434\u0432\u043E\u0438\u0445", "\u0412 \u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0443 \u0443\u0440\u043E\u043D +25%", { solo: 0.25 }]], ["str", "agi"]);
PT("berserk", ["\u042F\u0440\u043E\u0441\u0442\u044C", "#ff5a4a", { hurt: 7, hit: 2, crit: 3 }, { dmg: 0.3 }, 8], [
  [12, "\u0420\u0430\u0441\u043A\u043E\u043B", "strike", 2.7, 6, 0, "gsw2", "slash", "#ff8a6a", "\u0417\u0430\u043C\u0430\u0445 \u0431\u0435\u0437 \u043C\u044B\u0441\u043B\u0438 \u043E \u0437\u0430\u0449\u0438\u0442\u0435.", { rng: 3, arc: 2.6, kb: 5, wind: 0.2, st: { bleed: 5 }, rg: 15 }],
  [15, "\u0420\u0451\u0432", "aoe", 0.8, 14, 0, "roarOut", "shout", "#ff6a5a", "\u0412\u0440\u0430\u0433\u0438 \u043F\u044F\u0442\u044F\u0442\u0441\u044F, \u044F\u0440\u043E\u0441\u0442\u044C \u0440\u0430\u0441\u0442\u0451\u0442.", { r: 6, wind: 0.25, kb: 5, st: { weak: 4, slow: 2 }, rg: 30 }],
  [19, "\u041D\u0430\u043F\u0440\u043E\u043B\u043E\u043C", "dash", 2.6, 9, 0, "dashPunch", "rage", "#ff7a4a", "\u0411\u0435\u0436\u0430\u0442\u044C \u043F\u0440\u044F\u043C\u043E, \u0447\u0442\u043E \u0431\u044B \u0442\u0430\u043C \u043D\u0438 \u0441\u0442\u043E\u044F\u043B\u043E.", { D: 11, w: 2.2, st: { stun: 0.8 }, rc: 20 }],
  [24, "\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0439 \u0441\u0447\u0451\u0442", "strike", 3, 13, 0, "gsw3", "drain", "#ff3a3a", "\u0421\u0436\u0438\u0433\u0430\u0435\u0442 \u044F\u0440\u043E\u0441\u0442\u044C, \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u0435.", { rng: 3.2, arc: 2, wind: 0.35, big: 1, leech: 0.3, rc: 30, ra: 1.8 }],
  [30, "\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043F\u0435\u043B\u0435\u043D\u0430", "buff", 0, 60, 0, "rage", "rage", "#ff2a2a", "\u0414\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u0443\u0440\u043E\u043D, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u043D\u0438\u0435 \u0436\u0438\u0437\u043D\u0438. \u0423\u043C\u0435\u0440\u0435\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.", { t: 12, ult: 1, undying: 1, buff: { dmg: 0.5, spd: 0.25, leech: 0.12 } }]
], [["\u041D\u0430 \u043A\u0440\u0430\u044E", "\u0427\u0435\u043C \u043C\u0435\u043D\u044C\u0448\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F, \u0442\u0435\u043C \u0441\u0442\u0440\u0430\u0448\u043D\u0435\u0435", "burst", "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043A\u0430\u043F\u043B\u044F", "\u041D\u0438\u0436\u0435 \u0442\u0440\u0435\u0442\u0438 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0443\u0440\u043E\u043D +40%", { lowdmg: 0.4 }], ["\u041C\u044F\u0441\u043D\u0438\u043A", "\u041A\u0440\u043E\u0432\u044C \u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u043A\u0440\u043E\u0432\u044C", "dot", "\u0417\u0430\u043F\u0430\u0445 \u0436\u0435\u043B\u0435\u0437\u0430", "\u0412\u0440\u0430\u0433\u0438 \u0441 \u043A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435\u043C \u043B\u0435\u0447\u0430\u0442 \u0432\u0430\u0441 \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0434\u0430\u0440\u0435", { bleedleech: 0.06 }], ["\u041D\u0435\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043C\u044B\u0439", "\u041D\u0435 \u043F\u0430\u0434\u0430\u0442\u044C", "sustain", "\u041D\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F", "\u0420\u0430\u0437 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u044B \u043C\u0438\u043D\u0443\u0442\u044B \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 25% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { laststand: 0.25 }]], ["str", "hp"]);
PT("warden", ["\u0421\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C", "#c8d8f0", { hurt: 6, block: 8, hit: 2 }, { def: 0.18 }], [
  [12, "\u0429\u0438\u0442 \u0432 \u0437\u0443\u0431\u044B", "strike", 2.1, 6, 6, "bash", "shield", "#d8e4ff", "\u041A\u0440\u043E\u043C\u043A\u043E\u0439 \u0449\u0438\u0442\u0430. \u0412\u0440\u0430\u0433 \u0437\u043B\u0438\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0432\u0430\u0441.", { rng: 2.5, arc: 1.5, kb: 6, st: { stun: 0.9 }, taunt: 1, rg: 15 }],
  [15, "\u0421\u0442\u0435\u043D\u0430", "zone", 0, 18, 12, "guardS", "wall", "#b8c8e8", "\u0417\u0430 \u0432\u0430\u0448\u0435\u0439 \u0441\u043F\u0438\u043D\u043E\u0439 \u0443\u0440\u043E\u043D \u043F\u043E \u0434\u0440\u0443\u0437\u044C\u044F\u043C \u043C\u0435\u043D\u044C\u0448\u0435 \u043D\u0430 30%.", { r: 4.5, dur: 7, buff: { def: 0.3 }, rg: 10 }],
  [19, "\u0421\u0434\u0430\u0447\u0430", "aoe", 1.6, 12, 8, "bash2", "scales", "#e8f0ff", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u0443\u044E \u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u043C \u0432\u043E\u043A\u0440\u0443\u0433.", { r: 4.6, wind: 0.25, kb: 9, rc: 25, ra: 1.8 }],
  [24, "\u0426\u0435\u043F\u044C \u0441\u0442\u0440\u0430\u0436\u0430", "proj", 1.8, 13, 10, "throwOver", "hand", "#a8b8d8", "\u0411\u0440\u043E\u0441\u043E\u043A \u0446\u0435\u043F\u0438: \u043F\u0440\u0438\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0438 \u0434\u0435\u0440\u0436\u0438\u0442.", { r: 0.7, v: 26, L: 16, pierce: 1, pull: 1, look: "chain", st: { root: 1.6, mark: 5 }, rc: 20 }],
  [30, "\u0412\u043E\u0440\u043E\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u044B", "zone", 0.8, 60, 24, "shieldOver", "wall", "#ffe0a0", "\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u0438\u0437 \u0441\u0432\u0435\u0442\u0430: \u0432\u043D\u0443\u0442\u0440\u044C \u043D\u0435 \u0432\u043E\u0439\u0442\u0438, \u0434\u0440\u0443\u0437\u044C\u044F \u043F\u043E\u0447\u0442\u0438 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u044B.", { r: 6.5, dur: 10, dt: 0.8, ult: 1, cage: 1, buff: { def: 0.6 }, heal: 0.02 }]
], [["\u0411\u0430\u0441\u0442\u0438\u043E\u043D", "\u0414\u0435\u0440\u0436\u0430\u0442\u044C \u0443\u0434\u0430\u0440", "tank", "\u041D\u0438 \u0448\u0430\u0433\u0443", "\u041F\u043E\u043A\u0430 \u0432\u044B \u0441\u0442\u043E\u0438\u0442\u0435 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221220%", { stand: 0.2 }], ["\u0429\u0438\u0442 \u0434\u0440\u0443\u0437\u0435\u0439", "\u0414\u0435\u0440\u0436\u0430\u0442\u044C \u0441\u0442\u0440\u043E\u0439", "support", "\u041E\u0431\u0449\u0438\u0439 \u0449\u0438\u0442", "\u0412\u0430\u0448\u0430 \u0431\u0440\u043E\u043D\u044F \u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E \u043F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0440\u044F\u0434\u043E\u043C", { aura: 0.08 }], ["\u041A\u0430\u0440\u0430", "\u0414\u0435\u0440\u0436\u0430\u0442\u044C \u043E\u0431\u0438\u0434\u0443", "thorns", "\u0414\u043E\u043B\u0433 \u043F\u043B\u0430\u0442\u0435\u0436\u043E\u043C", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u0430\u043C \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u0438\u0445 \u0443\u0440\u043E\u043D\u0430", { thorn: 0.25 }]], ["def", "hp"]);
PT("blade", ["\u0420\u0438\u0442\u043C", "#dff0ff", { hit: 4, crit: 7 }, { crit: 0.18 }], [
  [12, "\u0420\u043E\u0441\u0447\u0435\u0440\u043A", "strike", 2.5, 5, 6, "kat3", "slash", "#e8f4ff", "\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0447\u0438\u0441\u0442\u0430\u044F \u043B\u0438\u043D\u0438\u044F.", { rng: 3.2, arc: 1.6, wind: 0.14, lunge: 2.4, rg: 15 }],
  [15, "\u041D\u043E\u0436\u043D\u044B", "guard", 0, 11, 6, "iaiHold", "parry", "#c8dcff", "\u0421\u0435\u043A\u0443\u043D\u0434\u0430 \u0442\u0438\u0448\u0438\u043D\u044B. \u0423\u0434\u0430\u0440 \u043F\u043E \u0432\u0430\u043C \u0441\u0442\u0430\u043D\u0435\u0442 \u0432\u0430\u0448\u0438\u043C \u0443\u0434\u0430\u0440\u043E\u043C.", { t: 1.1, k: 1, ret: 2.5, rg: 20 }],
  [19, "\u041F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446", "proj", 2.4, 9, 10, "gsw1", "moon", "#d0e4ff", "\u0420\u0430\u0437\u0440\u0435\u0437 \u0441\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441 \u043A\u043B\u0438\u043D\u043A\u0430 \u0438 \u043B\u0435\u0442\u0438\u0442.", { r: 1.4, v: 22, L: 16, pierce: 1, look: "arc", rc: 20 }],
  [24, "\u0421\u043D\u0435\u0433 \u043D\u0430 \u043B\u0435\u0437\u0432\u0438\u0438", "aoe", 0.8, 15, 14, "kat4", "petal", "#f4faff", "\u0412\u043E\u0441\u0435\u043C\u044C \u0440\u0430\u0437\u0440\u0435\u0437\u043E\u0432, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0443\u0432\u0438\u0434\u0435\u043B.", { r: 4.2, n: 8, dt: 0.12, rc: 35, inv: 1 }],
  [30, "\u041E\u0434\u043D\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435", "strike", 9, 50, 24, "iaiCut", "cross", "#ffffff", "\u041C\u0438\u0440 \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442. \u041F\u043E\u0442\u043E\u043C \u0440\u0430\u0441\u043F\u0430\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0434\u0432\u043E\u0435.", { rng: 8, arc: 2.6, wind: 0.7, big: 1, ult: 1, ra: 1, crit: 0.5 }]
], [["\u0422\u043E\u0447\u043D\u043E\u0441\u0442\u044C", "\u041E\u0434\u0438\u043D \u0443\u0434\u0430\u0440 \u0432 \u043D\u0443\u0436\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E", "crit", "\u0418\u0433\u043E\u043B\u044C\u043D\u043E\u0435 \u0443\u0448\u043A\u043E", "\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0443\u0434\u0430\u0440\u044B \u043D\u0435 \u0437\u043D\u0430\u044E\u0442 \u0431\u0440\u043E\u043D\u0438", { critpen: 1 }], ["\u041F\u043E\u0442\u043E\u043A", "\u041D\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0442\u044C\u0441\u044F", "weapon", "\u0412\u0442\u043E\u0440\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u0435\u0442\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0435\u0440\u0438\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F", { third: 1 }], ["\u0421\u0442\u043E\u0439\u043A\u0430", "\u0416\u0434\u0430\u0442\u044C \u043E\u0448\u0438\u0431\u043A\u0438", "counter", "\u041E\u0442\u0432\u0435\u0442 \u0440\u0430\u043D\u044C\u0448\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u0430", "\u041F\u043E\u0441\u043B\u0435 \u043E\u0442\u0431\u0438\u0442\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u0430 \u043E\u0442\u043A\u0430\u0442\u044B \u0441\u043E\u043A\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u043D\u0430 3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B", { parrycd: 3 }]], ["agi", "str"]);
PT("crusher", ["\u0420\u0430\u0437\u043C\u0430\u0445", "#d8b080", { hit: 8 }, { dmg: 0.15, stun: 0.1 }, 9], [
  [12, "\u041D\u0430\u043A\u043E\u0432\u0430\u043B\u044C\u043D\u044F", "strike", 3, 7, 6, "ham1", "break", "#e8c090", "\u0421\u0432\u0435\u0440\u0445\u0443 \u0432\u043D\u0438\u0437. \u041F\u0440\u043E\u0441\u0442\u043E \u0438 \u0434\u043E\u0445\u043E\u0434\u0447\u0438\u0432\u043E.", { rng: 3, arc: 1.4, wind: 0.32, st: { mark: 6 }, rg: 15 }],
  [15, "\u0422\u0440\u0435\u0449\u0438\u043D\u0430", "beam", 2.4, 10, 10, "ham2", "quake", "#c8a070", "\u0417\u0435\u043C\u043B\u044F \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432\u043F\u0435\u0440\u0451\u0434 \u043D\u0430 \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432.", { L: 12, w: 2.4, wind: 0.3, look: "spikes", st: { slow: 3 }, rg: 10 }],
  [19, "\u041C\u0430\u044F\u0442\u043D\u0438\u043A", "spin", 1, 14, 12, "hamSpin", "whirl", "#e0b880", "\u0420\u0430\u0441\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0438 \u043D\u0435 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0442\u044C.", { r: 3.8, n: 6, dt: 0.3, kb: 7, rc: 25 }],
  [24, "\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0448\u0430\u0433", "leap", 3.8, 15, 14, "leapSm", "star", "#ffc870", "\u041F\u0440\u044B\u0436\u043E\u043A, \u043F\u043E\u0441\u043B\u0435 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043C\u0435\u043D\u044F\u044E\u0442 \u043A\u0430\u0440\u0442\u0443.", { r: 4.8, D: 11, h: 4, kb: 8, st: { stun: 1.2 }, rc: 30, ra: 1 }],
  [30, "\u0413\u043E\u0440\u0430 \u043F\u0430\u0434\u0430\u0435\u0442", "rain", 3.6, 55, 26, "castUp", "meteor", "#d89a50", "\u0421\u043A\u0430\u043B\u044B \u0441 \u043D\u0435\u0431\u0430. \u041E\u0442\u043A\u0443\u0434\u0430 \u2014 \u043D\u0435 \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0439\u0442\u0435.", { r: 3.4, R: 7, n: 7, dt: 0.35, D: 14, look: "rock", ult: 1, st: { stun: 1 } }]
], [["\u0414\u0440\u043E\u0431\u0438\u043B\u044C\u0449\u0438\u043A", "\u041B\u043E\u043C\u0430\u0442\u044C \u0431\u0440\u043E\u043D\u044E", "boss", "\u041F\u044B\u043B\u044C", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440 \u0441\u043D\u0438\u0436\u0430\u0435\u0442 \u0431\u0440\u043E\u043D\u044E \u0432\u0440\u0430\u0433\u0430, \u0434\u043E 40%", { shred: 0.4 }], ["\u041B\u0430\u0432\u0438\u043D\u0430", "\u0427\u0435\u043C \u0438\u0445 \u0431\u043E\u043B\u044C\u0448\u0435, \u0442\u0435\u043C \u043B\u0443\u0447\u0448\u0435", "aoe", "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0442\u043E\u043B\u0447\u043E\u043A", "\u0423\u0434\u0430\u0440\u044B \u043F\u043E \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442\u0434\u0430\u044E\u0442\u0441\u044F \u0432\u0442\u043E\u0440\u043E\u0439 \u0432\u043E\u043B\u043D\u043E\u0439", { aftershock: 0.4 }], ["\u0421\u043A\u0430\u043B\u0430", "\u041D\u0435 \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C", "tank", "\u0412\u0435\u0441", "\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0443\u0434\u0430\u0440\u0430 \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221220%", { atkdef: 0.2 }]], ["str", "hp"]);
PT("hunter", ["\u041F\u0440\u0438\u0446\u0435\u043B", "#c8f0a0", { far: 6, crit: 5, sec: 1.5 }, { crit: 0.12, dmg: 0.1 }], [
  [12, "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B", "proj", 1.1, 5, 5, "bowS", "arrow", "#e0ffc0", "\u0422\u0440\u0438 \u0441\u0442\u0440\u0435\u043B\u044B \u043E\u0434\u043D\u0430 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439.", { r: 0.3, v: 34, L: 22, n: 3, spread: 0.08, look: "arrow", wind: 0.2, rg: 15 }],
  [15, "\u0421\u0438\u043B\u043E\u043A", "zone", 1.6, 12, 8, "pick", "trap", "#b8d890", "\u041F\u0435\u0442\u043B\u044F \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E, \u043A\u0442\u043E \u043D\u0430\u0441\u0442\u0443\u043F\u0438\u0442.", { r: 2, dur: 14, once: 1, D: 10, st: { root: 3, mark: 6 }, rg: 10 }],
  [19, "\u0421\u043E\u043A\u043E\u043B", "orbit", 0.7, 16, 12, "point", "hop", "#ffe0a0", "\u041F\u0442\u0438\u0446\u0430 \u043A\u0440\u0443\u0436\u0438\u0442 \u0438 \u043A\u043B\u044E\u0451\u0442 \u0432\u0441\u0435\u0445 \u0440\u044F\u0434\u043E\u043C.", { t: 12, r: 6, dt: 0.7, look: "hawk" }],
  [24, "\u0421\u0442\u0440\u0435\u043B\u0430 \u043E\u0445\u043E\u0442\u043D\u0438\u043A\u0430", "proj", 4.4, 13, 12, "bowS", "target", "#a8f070", "\u0412\u0435\u0441\u044C \u043F\u0440\u0438\u0446\u0435\u043B \u2014 \u0432 \u043E\u0434\u043D\u0443 \u0441\u0442\u0440\u0435\u043B\u0443.", { r: 0.45, v: 46, L: 30, pierce: 1, wind: 0.7, look: "arrow", kb: 8, rc: 35, ra: 1.4, crit: 0.3 }],
  [30, "\u0414\u0438\u043A\u0430\u044F \u043E\u0445\u043E\u0442\u0430", "rain", 1.2, 50, 24, "bowSky", "rain", "#d8ff90", "\u041B\u0435\u0441 \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0432\u0430\u043C\u0438.", { r: 1.8, R: 8, n: 34, dt: 0.11, D: 24, look: "arrow", ult: 1, st: { slow: 2 } }]
], [["\u0421\u043D\u0430\u0439\u043F\u0435\u0440", "\u0414\u0430\u043B\u0435\u043A\u043E \u0438 \u0442\u043E\u0447\u043D\u043E", "range", "\u041A\u043E\u043D\u0435\u0446 \u0434\u044B\u0445\u0430\u043D\u0438\u044F", "\u041D\u0435\u043F\u043E\u0434\u0432\u0438\u0436\u043D\u044B\u0439 \u0441\u0442\u0440\u0435\u043B\u043E\u043A \u0431\u044C\u0451\u0442 \u043D\u0430 30% \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { still: 0.3 }], ["\u0417\u0432\u0435\u0440\u043E\u043B\u043E\u0432", "\u041B\u043E\u0432\u0438\u0442\u044C \u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u044C", "control", "\u041A\u0430\u043F\u043A\u0430\u043D \u043D\u0430 \u043A\u0430\u043F\u043A\u0430\u043D\u0435", "\u041F\u043E\u0439\u043C\u0430\u043D\u043D\u044B\u0435 \u0432\u0440\u0430\u0433\u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 +30% \u0443\u0440\u043E\u043D\u0430", { ctled: 0.3 }], ["\u0421\u043B\u0435\u0434\u043E\u043F\u044B\u0442", "\u0418\u0434\u0442\u0438 \u043F\u043E \u0441\u043B\u0435\u0434\u0443", "execute", "\u0427\u0443\u0442\u044C\u0451", "\u041F\u043E\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0435 \u0432\u0440\u0430\u0433\u0438 \u0432\u0438\u0434\u043D\u044B \u0438 \u0442\u0435\u0440\u044F\u044E\u0442 25% \u0431\u0440\u043E\u043D\u0438", { markpen: 0.25 }]], ["agi", "per"]);
PT("elem", ["\u041D\u0430\u043A\u0430\u043B", "#ff9a5a", { cast: 14, hit: 1 }, { mag: 0.2 }, 7], [
  [12, "\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0448\u0438\u043F", "proj", 2.1, 5, 10, "stfC", "rune", "#9ae0ff", "\u0425\u043E\u043B\u043E\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0434\u0435\u0440\u0436\u0438\u0442 \u0437\u0430 \u043D\u043E\u0433\u0438.", { r: 0.4, v: 26, L: 20, look: "ice", st: { slow: 4 }, rg: 10 }],
  [15, "\u041A\u043E\u043B\u044C\u0446\u043E \u043E\u0433\u043D\u044F", "aoe", 2.4, 10, 14, "castUp", "fire", "#ff8a3a", "\u0412\u043E\u043B\u043D\u0430 \u043F\u043B\u0430\u043C\u0435\u043D\u0438 \u043E\u0442 \u043D\u043E\u0433.", { r: 5.5, wind: 0.3, kb: 6, look: "fire", st: { burn: 5 }, rg: 15 }],
  [19, "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043A\u0443\u043B\u0430\u043A", "beam", 2.7, 12, 16, "stfB", "quake", "#d0b090", "\u0413\u043B\u044B\u0431\u044B \u0440\u0432\u0443\u0442\u0441\u044F \u0438\u0437-\u043F\u043E\u0434 \u0437\u0435\u043C\u043B\u0438.", { L: 13, w: 2.2, wind: 0.3, look: "spikes", st: { stun: 0.8 } }],
  [24, "\u0428\u0430\u0440\u043E\u0432\u0430\u044F \u043C\u043E\u043B\u043D\u0438\u044F", "proj", 1.5, 14, 20, "stfB", "bolt", "#b8c8ff", "\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u0430\u044F, \u0437\u043B\u0430\u044F, \u0431\u044C\u0451\u0442 \u0432\u0441\u0435\u0445 \u043F\u043E \u043F\u0443\u0442\u0438.", { r: 1.4, v: 7, L: 18, pierce: 1, chain: 4, look: "ball", rc: 30, st: { stun: 0.5 } }],
  [30, "\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0438\u0445\u0438\u0438", "zone", 2.2, 55, 40, "castUp", "storm", "#ffffff", "\u041E\u0433\u043E\u043D\u044C, \u043B\u0451\u0434, \u043A\u0430\u043C\u0435\u043D\u044C \u0438 \u0433\u0440\u043E\u0437\u0430 \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E.", { r: 8, dur: 8, dt: 0.45, D: 16, look: "storm", ult: 1, ra: 0.6, st: { burn: 3, slow: 2 } }]
], [["\u041F\u0435\u043F\u0435\u043B", "\u041E\u0433\u043E\u043D\u044C \u0438 \u0442\u043E, \u0447\u0442\u043E \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E", "dot", "\u0420\u0430\u0437\u0433\u043E\u0440\u0430\u0439\u0441\u044F", "\u0413\u043E\u0440\u044F\u0449\u0438\u0435 \u0432\u0440\u0430\u0433\u0438 \u0432\u0437\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043C\u0435\u0440\u0442\u0438", { boomkill: 1 }], ["\u041C\u0435\u0440\u0437\u043B\u043E\u0442\u0430", "\u0417\u0430\u043C\u0435\u0434\u043B\u0438\u0442\u044C \u0438 \u0440\u0430\u0441\u043A\u043E\u043B\u043E\u0442\u044C", "control", "\u0425\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u044C", "\u041F\u043E \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u043C \u0438 \u043E\u0433\u043B\u0443\u0448\u0451\u043D\u043D\u044B\u043C \u0443\u0440\u043E\u043D +30%", { ctled: 0.3 }], ["\u0413\u0440\u043E\u0437\u0430", "\u0427\u0438\u0441\u0442\u0430\u044F \u0441\u0438\u043B\u0430", "magic", "\u0420\u0430\u0437\u0440\u044F\u0434", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u0435\u0442\u0438\u0439 \u043D\u0430\u0432\u044B\u043A \u0431\u044C\u0451\u0442 \u0434\u0432\u0430\u0436\u0434\u044B", { thirdcast: 1 }]], ["int", "per"]);
PT("scribe", ["\u0421\u0442\u0440\u043E\u043A\u0438", "#c8a0ff", { cast: 16, hit: 2 }, { cdr: 0.15, mag: 0.1 }], [
  [12, "\u0421\u043B\u043E\u0432\u043E \xAB\u0411\u043E\u043B\u044C\xBB", "proj", 2, 5, 10, "tomC", "rune", "#d8b0ff", "\u041D\u0430\u043F\u0438\u0441\u0430\u043D\u043E \u043E\u0442 \u0440\u0443\u043A\u0438. \u0427\u0443\u0436\u043E\u0439.", { r: 0.5, v: 20, L: 18, look: "rune", st: { bleed: 5 }, rg: 10 }],
  [15, "\u041F\u043E\u043B\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B", "zone", 0.8, 12, 14, "tomB", "circle", "#b890ff", "\u041F\u043E\u043B\u0435 \u0440\u0443\u043D: \u0432\u0440\u0430\u0433\u0438 \u0432\u044F\u0437\u043D\u0443\u0442, \u0432\u044B \u043F\u0438\u0448\u0435\u0442\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435.", { r: 4.5, dur: 7, dt: 0.6, D: 12, st: { slow: 1.4 }, rg: 10 }],
  [19, "\u0412\u044B\u0447\u0435\u0440\u043A\u043D\u0443\u0442\u044C", "strike", 3.2, 12, 14, "tomB", "slash", "#e8d0ff", "\u041E\u0434\u043D\u0430 \u0447\u0435\u0440\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u0432\u0441\u0451 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435.", { rng: 7, arc: 1, wind: 0.3, rc: 25, ra: 1.2 }],
  [24, "\u0421\u043D\u043E\u0441\u043A\u0430", "orbit", 0.7, 18, 18, "tomC", "orbit", "#fff0d0", "\u0421\u0442\u0440\u043E\u043A\u0438 \u043A\u0440\u0443\u0436\u0430\u0442 \u0440\u044F\u0434\u043E\u043C \u0438 \u0436\u0433\u0443\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u043F\u043E\u0434\u043E\u0448\u0451\u043B.", { t: 12, r: 3.4, dt: 0.45, buff: { def: 0.1 } }],
  [30, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0433\u043B\u0430\u0432\u0430", "rain", 2.4, 55, 40, "castUp", "tome", "#d0a0ff", "\u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u043D\u0435\u0431\u0435 \u0438 \u0434\u043E\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432.", { r: 2.6, R: 8, n: 16, dt: 0.22, D: 16, look: "page", ult: 1, ra: 0.6 }]
], [["\u0420\u0435\u0434\u0430\u043A\u0442\u043E\u0440", "\u041F\u0440\u0430\u0432\u0438\u0442\u044C \u043C\u0438\u0440 \u043D\u0430 \u0445\u043E\u0434\u0443", "magic", "\u041F\u0440\u0430\u0432\u043A\u0430", "\u0421\u0436\u0438\u0433\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0438, \u0432\u044B \u0441\u043E\u043A\u0440\u0430\u0449\u0430\u0435\u0442\u0435 \u0432\u0441\u0435 \u043E\u0442\u043A\u0430\u0442\u044B \u043D\u0430 2 \u0441\u0435\u043A\u0443\u043D\u0434\u044B", { spendcd: 2 }], ["\u041C\u0435\u043B\u043A\u0438\u0439 \u0448\u0440\u0438\u0444\u0442", "\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435, \u043D\u043E \u0432\u0435\u0440\u043D\u044B\u0435 \u0441\u043B\u043E\u0432\u0430", "dot", "\u0427\u0438\u0442\u0430\u0439\u0442\u0435 \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E", "\u042F\u0434\u044B \u0438 \u0440\u0430\u043D\u044B \u043E\u0442 \u0432\u0430\u0441 \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0434\u043E \u0442\u0440\u0451\u0445 \u0440\u0430\u0437", { dotstack: 1 }], ["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442", "\u041A\u0440\u0435\u043F\u043A\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430", "tank", "\u041A\u043D\u0438\u0436\u043D\u044B\u0439 \u0449\u0438\u0442", "\u0422\u0440\u0435\u0442\u044C \u0443\u0440\u043E\u043D\u0430 \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u043C\u0430\u043D\u0443, \u043F\u043E\u043A\u0430 \u043E\u043D\u0430 \u0435\u0441\u0442\u044C", { manash: 0.3 }]], ["int", "per"]);
PT("healer", ["\u0411\u043B\u0430\u0433\u043E\u0434\u0430\u0442\u044C", "#8affb0", { heal: 9, sec: 1.5 }, { heal: 0.25 }], [
  [12, "\u041B\u0443\u0447", "beam", 1.7, 5, 8, "stfC", "heal", "#c0ffd8", "\u0421\u0432\u0435\u0442 \u0436\u0436\u0451\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u043B\u0435\u0447\u0438\u0442 \u0434\u0440\u0443\u0437\u0435\u0439 \u0440\u044F\u0434\u043E\u043C.", { L: 14, w: 1.6, party: 1, leech: 0.5, rg: 12 }],
  [15, "\u041A\u0440\u0443\u0433 \u0436\u0438\u0437\u043D\u0438", "zone", 0, 16, 18, "castUp", "circle", "#a0ffc0", "\u0417\u0435\u043C\u043B\u044F, \u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0437\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u0440\u0430\u043D\u044B.", { r: 5, dur: 9, heal: 0.03, rg: 10 }],
  [19, "\u041E\u0431\u0435\u0440\u0435\u0433", "buff", 0, 14, 16, "offerHand", "shield2", "#e0fff0", "\u0429\u0438\u0442 \u043D\u0430 20% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435.", { t: 8, party: 1, shield: 0.2, rc: 20 }],
  [24, "\u0427\u0438\u0441\u0442\u0430\u044F \u0432\u043E\u0434\u0430", "heal", 3.2, 14, 22, "castUp", "drain", "#7affd0", "\u0412\u0441\u044F \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0442\u044C \u2014 \u0442\u043E\u043C\u0443, \u043A\u043E\u043C\u0443 \u0445\u0443\u0436\u0435 \u0432\u0441\u0435\u0445.", { r: 16, one: 1, cleanse: 1, rc: 30, ra: 1.4 }],
  [30, "\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0443\u043C\u0440\u0451\u0442", "zone", 0.8, 70, 40, "castUp", "dove", "#ffffff", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0432 \u043A\u0440\u0443\u0433\u0435 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u043E\u0433\u0438\u0431\u043D\u0443\u0442\u044C.", { r: 8, dur: 8, dt: 0.8, heal: 0.05, undying: 1, ult: 1 }]
], [["\u041C\u0438\u043B\u043E\u0441\u0435\u0440\u0434\u0438\u0435", "\u041B\u0435\u0447\u0438\u0442\u044C \u0441\u0438\u043B\u044C\u043D\u0435\u0435", "support", "\u041F\u043E\u043B\u043D\u0430\u044F \u0447\u0430\u0448\u0430", "\u041B\u0435\u0447\u0435\u043D\u0438\u0435 \u0441\u0432\u0435\u0440\u0445 \u043C\u0435\u0440\u044B \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0449\u0438\u0442\u043E\u043C", { overheal: 0.5 }], ["\u0421\u0432\u0435\u0442 \u043A\u0430\u0440\u0430\u044E\u0449\u0438\u0439", "\u041B\u0435\u0447\u0435\u043D\u0438\u0435 \u2014 \u0442\u043E\u0436\u0435 \u043E\u0440\u0443\u0436\u0438\u0435", "magic", "\u0414\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u0441\u0432\u0435\u0442\u0430", "\u041B\u0435\u0447\u0435\u043D\u0438\u0435 \u0440\u0430\u043D\u0438\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0440\u044F\u0434\u043E\u043C \u0441 \u0446\u0435\u043B\u044C\u044E", { healdmg: 0.5 }], ["\u0414\u043E\u043B\u0433\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430", "\u041D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F", "resource", "\u0420\u043E\u0434\u043D\u0438\u043A", "\u041F\u0440\u0438 \u043F\u043E\u043B\u043D\u043E\u0439 \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0442\u0438 \u043D\u0430\u0432\u044B\u043A\u0438 \u043D\u0435 \u0442\u0440\u0430\u0442\u044F\u0442 \u043C\u0430\u043D\u0443", { peakfree: 1 }]], ["int", "cha"]);
PT("shadow", ["\u0422\u0435\u043D\u044C", "#a890e0", { back: 10, crit: 6, hit: 2 }, { crit: 0.12, spd: 0.08 }], [
  [12, "\u041F\u043E\u0434\u043B\u043E\u0441\u0442\u044C", "strike", 2.4, 5, 6, "dag3", "back", "#c0a8f0", "\u0421\u043E \u0441\u043F\u0438\u043D\u044B \u2014 \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u043D\u0435\u0435.", { rng: 2.4, arc: 1.2, wind: 0.12, bs: 1, st: { bleed: 5 }, rg: 15 }],
  [15, "\u0414\u044B\u043C", "stealth", 0, 16, 8, "smoke", "hide", "#8a80a8", "\u0411\u044B\u043B \u2014 \u0438 \u043D\u0435\u0442. \u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440 \u0438\u0437 \u0434\u044B\u043C\u0430 \u0434\u0432\u043E\u0439\u043D\u043E\u0439.", { t: 4, first: 1, rg: 10 }],
  [19, "\u042F\u0434\u043E\u0432\u0438\u0442\u044B\u0439 \u0432\u0435\u0435\u0440", "proj", 0.8, 10, 10, "throwOver", "fan", "#a0e080", "\u0414\u0435\u0432\u044F\u0442\u044C \u043E\u0442\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0445 \u043D\u043E\u0436\u0435\u0439.", { n: 9, spread: 1.6, r: 0.25, v: 24, L: 12, look: "knife", st: { poison: 7 }, rc: 15 }],
  [24, "\u0422\u044B\u0441\u044F\u0447\u0430 \u043F\u043E\u0440\u0435\u0437\u043E\u0432", "strike", 0.6, 14, 12, "dag4", "multi", "#d0b0ff", "\u041F\u0440\u044B\u0436\u043A\u0438 \u043C\u0435\u0436\u0434\u0443 \u0432\u0440\u0430\u0433\u0430\u043C\u0438, \u043F\u043E \u043F\u043E\u0440\u0435\u0437\u0443 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E.", { rng: 5, arc: 6.3, n: 12, dt: 0.11, inv: 1, jump: 1, rc: 35, seq: ["dag1", "dag2", "dag3", "dag4"] }],
  [30, "\u041F\u0440\u0438\u0433\u043E\u0432\u043E\u0440", "blink", 10, 50, 20, "dag4", "skull", "#b080ff", "\u0417\u0430 \u0441\u043F\u0438\u043D\u043E\u0439 \u0441\u0430\u043C\u043E\u0433\u043E \u0441\u043B\u0430\u0431\u043E\u0433\u043E. \u041D\u0438\u0436\u0435 \u0442\u0440\u0435\u0442\u0438 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u043E\u043D \u0443\u0436\u0435 \u043C\u0451\u0440\u0442\u0432.", { D: 18, behind: 1, weakest: 1, rng: 3, exec: 1.2, ult: 1, big: 1 }]
], [["\u0423\u0431\u0438\u0439\u0446\u0430", "\u041E\u0434\u0438\u043D \u0443\u0434\u0430\u0440 \u2014 \u043E\u0434\u043D\u0430 \u0446\u0435\u043B\u044C", "execute", "\u0422\u043E\u0447\u043A\u0430", "\u0423\u0431\u0438\u0439\u0441\u0442\u0432\u043E \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432 \u0442\u0435\u043D\u044C \u043D\u0430 3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B", { killhide: 3 }], ["\u041E\u0442\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C", "\u0422\u0435\u0440\u043F\u0435\u043D\u0438\u0435 \u0438 \u0441\u043A\u043B\u044F\u043D\u043A\u0438", "dot", "\u041F\u0440\u043E\u0442\u0438\u0432\u043E\u044F\u0434\u0438\u044F \u043D\u0435\u0442", "\u042F\u0434 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u0438 \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u043E \u0442\u0440\u0451\u0445 \u0440\u0430\u0437", { dotstack: 1 }], ["\u041F\u0440\u0438\u0437\u0440\u0430\u043A", "\u041D\u0435 \u0431\u044B\u0442\u044C \u0442\u0430\u043C, \u043A\u0443\u0434\u0430 \u0431\u044C\u044E\u0442", "counter", "\u0421\u043A\u0432\u043E\u0437\u043D\u044F\u043A", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0448\u0435\u0441\u0442\u043E\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E \u0432\u0430\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E", { dodgep: 0.16 }]], ["agi", "luck"]);
PT("lancer", ["\u0412\u0435\u0442\u0435\u0440", "#a8e0ff", { hit: 4, dodge: 12, air: 10 }, { spd: 0.1, dmg: 0.12 }], [
  [12, "\u041A\u043B\u044E\u0432", "beam", 2.3, 5, 6, "spr1", "spear", "#d0f0ff", "\u0423\u043A\u043E\u043B, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439 \u0432\u0440\u0430\u0433\u0430.", { L: 8, w: 1.2, wind: 0.16, rg: 12 }],
  [15, "\u0412\u0437\u043B\u0451\u0442", "leap", 2, 8, 8, "vaultUp", "hop", "#c0ecff", "\u041E\u043F\u0435\u0440\u0435\u0442\u044C\u0441\u044F \u043D\u0430 \u043A\u043E\u043F\u044C\u0451 \u0438 \u043F\u0435\u0440\u0435\u043B\u0435\u0442\u0435\u0442\u044C.", { r: 2.6, D: 10, h: 5, inv: 1, rg: 18 }],
  [19, "\u041A\u043E\u043B\u0435\u0441\u043E", "spin", 0.75, 12, 10, "stfSpin", "whirl", "#b0e8ff", "\u041A\u043E\u043F\u044C\u0451 \u043E\u0442\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u0435\u043B\u044B \u0438 \u043F\u0430\u043B\u044C\u0446\u044B.", { r: 3.8, n: 7, dt: 0.2, kb: 3, buff: { def: 0.2 }, t: 2, rc: 15 }],
  [24, "\u0423\u0434\u0430\u0440 \u0441 \u043D\u0435\u0431\u0430", "leap", 4.4, 14, 14, "diveSpear", "star", "#80d0ff", "\u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0432\u0435\u0442\u0435\u0440, \u0442\u0435\u043C \u043D\u0438\u0436\u0435 \u0432\u0440\u0430\u0433.", { r: 4, D: 14, h: 9, inv: 1, st: { stun: 1 }, rc: 35, ra: 1.3 }],
  [30, "\u0414\u0440\u0430\u043A\u043E\u043D \u0441\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F", "rain", 1.7, 50, 26, "castUp", "spear", "#6ac8ff", "\u041D\u0435\u0431\u043E \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u043A\u043E\u043F\u044C\u0451.", { r: 2, R: 7, n: 18, dt: 0.16, D: 18, look: "spear", ult: 1, st: { root: 1 } }]
], [["\u041D\u0435\u0431\u043E", "\u0416\u0438\u0442\u044C \u0432 \u043F\u0440\u044B\u0436\u043A\u0435", "speed", "\u0411\u0435\u0437 \u0437\u0435\u043C\u043B\u0438", "\u041F\u0440\u044B\u0436\u043A\u0438 \u0441\u043E\u043A\u0440\u0430\u0449\u0430\u044E\u0442 \u043E\u0442\u043A\u0430\u0442 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u043D\u0430\u0432\u044B\u043A\u043E\u0432 \u043D\u0430 2 \u0441\u0435\u043A\u0443\u043D\u0434\u044B", { leapcd: 2 }], ["\u041E\u0441\u0442\u0440\u0438\u0451", "\u041F\u0440\u043E\u043D\u0437\u0430\u0442\u044C", "weapon", "\u041D\u0430\u0441\u043A\u0432\u043E\u0437\u044C", "\u0423\u0434\u0430\u0440\u044B \u043A\u043E\u043F\u044C\u044F \u0434\u043E\u0441\u0442\u0430\u044E\u0442 \u043D\u0430 \u0434\u0432\u0430 \u043C\u0435\u0442\u0440\u0430 \u0434\u0430\u043B\u044C\u0448\u0435", { reach: 2 }], ["\u0427\u0435\u0448\u0443\u044F", "\u041A\u0440\u0435\u043F\u043A\u0430\u044F \u0448\u043A\u0443\u0440\u0430 \u0434\u0440\u0430\u043A\u043E\u043D\u0430", "sustain", "\u041A\u0440\u043E\u0432\u044C \u0434\u0440\u0430\u043A\u043E\u043D\u0430", "\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0438\u0437 \u043F\u0440\u044B\u0436\u043A\u0430 \u043B\u0435\u0447\u0430\u0442 \u043D\u0430 4% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { airheal: 0.04 }]], ["str", "agi"]);
PT("hero", ["\u0412\u0434\u043E\u0445\u043D\u043E\u0432\u0435\u043D\u0438\u0435", "#ffe08a", { kill: 12, hit: 2.5, sec: 1 }, { dmg: 0.08, def: 0.08, crit: 0.05 }], [
  [12, "\u0420\u044B\u0432\u043E\u043A \u0433\u0435\u0440\u043E\u044F", "dash", 2.1, 7, 7, "dashPunch", "dashcut", "#ffe8a8", "\u0411\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u0441\u0435\u0445 \u0442\u0443\u0434\u0430, \u0433\u0434\u0435 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C.", { D: 9, w: 1.7, rg: 12 }],
  [15, "\u041D\u0435 \u0441\u0434\u0430\u0432\u0430\u0442\u044C\u0441\u044F", "heal", 1.6, 16, 10, "flexUp", "heal", "#ffd890", "\u0421\u043E\u0431\u0440\u0430\u0442\u044C\u0441\u044F \u0441 \u0441\u0438\u043B\u0430\u043C\u0438. \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0442\u043E\u0436\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F.", { r: 8, rg: 12 }],
  [19, "\u041F\u0440\u0430\u0432\u043E\u0435 \u0434\u0435\u043B\u043E", "cone", 2.6, 10, 10, "gsw2", "wave", "#ffd060", "\u0412\u0437\u043C\u0430\u0445, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0441\u0432\u0435\u0442.", { L: 7, arc: 1.6, kb: 8, rc: 20 }],
  [24, "\u0417\u043D\u0430\u043C\u044F", "zone", 0, 26, 16, "shieldOver", "clan", "#ffcc50", "\u0412\u043E\u0442\u043A\u043D\u0443\u0442\u044C \u0437\u043D\u0430\u043C\u044F: \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043C \u0432\u0441\u0435 \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", { r: 7, dur: 14, look: "flag", buff: { dmg: 0.18, def: 0.12 }, rc: 30 }],
  [30, "\u041C\u043E\u043C\u0435\u043D\u0442 \u0441\u043B\u0430\u0432\u044B", "strike", 6.5, 50, 24, "heavyHit", "star", "#fff0a0", "\u0422\u043E\u0442 \u0441\u0430\u043C\u044B\u0439 \u0443\u0434\u0430\u0440, \u043F\u0440\u043E \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u043E\u0442\u043E\u043C \u043F\u043E\u044E\u0442.", { rng: 5, arc: 2.4, wind: 0.5, big: 1, kb: 16, ult: 1, ra: 1.4 }]
], [["\u0412\u043E\u0438\u043D", "\u041C\u0435\u0447 \u0434\u043B\u044F \u043B\u044E\u0431\u043E\u0433\u043E \u0434\u0435\u043B\u0430", "weapon", "\u041D\u0430 \u0432\u0441\u0435 \u0440\u0443\u043A\u0438", "\u041B\u044E\u0431\u043E\u0435 \u043E\u0440\u0443\u0436\u0438\u0435 \u043B\u043E\u0436\u0438\u0442\u0441\u044F \u0432 \u0440\u0443\u043A\u0443: \u0443\u0440\u043E\u043D +12%", { dmg: 0.12 }], ["\u0412\u043E\u0436\u0430\u043A", "\u0412\u0435\u0441\u0442\u0438 \u0437\u0430 \u0441\u043E\u0431\u043E\u0439", "party", "\u0417\u0430 \u043C\u043D\u043E\u0439!", "\u0412\u0434\u043E\u0445\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0434\u0435\u043B\u0438\u0442\u0441\u044F \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439 \u0440\u044F\u0434\u043E\u043C", { aura: 0.08 }], ["\u0421\u043A\u0438\u0442\u0430\u043B\u0435\u0446", "\u0414\u043E\u0440\u043E\u0433\u0430 \u043A\u043E\u0440\u043C\u0438\u0442", "luck", "\u0412\u0435\u0437\u0451\u0442 \u0442\u043E\u043C\u0443, \u043A\u0442\u043E \u0438\u0434\u0451\u0442", "\u041E\u043F\u044B\u0442 \u0438 \u0434\u043E\u0431\u044B\u0447\u0430 +15%", { luck: 0.15, xp: 0.15 }]], ["str", "hp"]);
PT("dungeon", ["\u0427\u0443\u0442\u044C\u0451", "#d8c0ff", { kill: 8, hit: 3 }, { dmg: 0.1, luck: 0.15 }], [
  [12, "\u041A\u0440\u044E\u043A", "proj", 1.6, 7, 6, "throwOver", "hand", "#c8b0f0", "\u041F\u043E\u0434\u0442\u044F\u043D\u0443\u0442\u044C \u0432\u0440\u0430\u0433\u0430 \u043F\u043E\u0431\u043B\u0438\u0436\u0435. \u0418\u043B\u0438 \u0441\u0435\u0431\u044F \u043A \u0432\u044B\u0445\u043E\u0434\u0443.", { r: 0.5, v: 28, L: 15, pull: 1, look: "chain", st: { stun: 0.6 }, rg: 12 }],
  [15, "\u0424\u0430\u043A\u0435\u043B", "cone", 1.9, 10, 8, "throwOver", "fire", "#ffb060", "\u0422\u0435\u043C\u043D\u043E\u0442\u0430 \u043E\u0442\u0441\u0442\u0443\u043F\u0430\u0435\u0442, \u0430 \u0441 \u043D\u0435\u0439 \u0438 \u0442\u0435, \u043A\u0442\u043E \u0432 \u043D\u0435\u0439.", { L: 6, arc: 1.5, st: { burn: 5, weak: 3 }, rg: 10 }],
  [19, "\u0421\u043B\u0430\u0431\u043E\u0435 \u043C\u0435\u0441\u0442\u043E", "strike", 3, 11, 10, "stab", "target", "#e0c8ff", "\u0412\u044B \u0442\u0430\u043A\u0438\u0445 \u0443\u0436\u0435 \u0432\u0438\u0434\u0435\u043B\u0438.", { rng: 2.8, arc: 1, wind: 0.22, st: { mark: 8 }, rc: 20 }],
  [24, "\u041F\u0440\u0438\u0432\u0430\u043B", "zone", 0, 40, 14, "pick", "soup", "#ffd890", "\u041A\u043E\u0441\u0442\u0451\u0440: \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0441\u0438\u043B\u044B \u0438 \u043E\u0442\u043A\u0430\u0442\u044B.", { r: 5, dur: 10, look: "camp", heal: 0.03, buff: { cdr: 0.2 } }],
  [30, "\u041E\u0431\u0432\u0430\u043B", "rain", 2.8, 50, 24, "ham2", "meteor", "#b8a0d8", "\u0412\u044B \u0437\u043D\u0430\u0435\u0442\u0435, \u043A\u0430\u043A\u043E\u0439 \u043A\u0430\u043C\u0435\u043D\u044C \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u043E\u0442\u043E\u043B\u043E\u043A.", { r: 3, R: 7, n: 9, dt: 0.28, D: 14, look: "rock", ult: 1, st: { stun: 1.2 } }]
], [["\u041E\u0445\u043E\u0442\u0430 \u043D\u0430 \u0445\u043E\u0437\u044F\u0435\u0432", "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0438 \u0441\u0442\u0440\u0430\u0448\u043D\u044B\u0435", "boss", "\u0421\u0442\u0430\u0440\u044B\u0439 \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0439", "\u041F\u043E \u0431\u043E\u0441\u0441\u0430\u043C \u0443\u0440\u043E\u043D +20%", { bossd: 0.2 }], ["\u041A\u043B\u0430\u0434\u043E\u0438\u0441\u043A\u0430\u0442\u0435\u043B\u044C", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0443\u0433\u043E\u043B \u2014 \u0442\u0430\u0439\u043D\u0438\u043A", "luck", "\u0414\u0432\u043E\u0439\u043D\u043E\u0435 \u0434\u043D\u043E", "\u0421\u0443\u043D\u0434\u0443\u043A\u0438 \u0438 \u0431\u043E\u0441\u0441\u044B \u0434\u0430\u044E\u0442 \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043F\u0440\u0435\u0434\u043C\u0435\u0442", { extraloot: 1 }], ["\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u0436\u0438\u0442\u0435\u043B\u044C", "\u0412\u044B\u0439\u0442\u0438 \u0436\u0438\u0432\u044B\u043C", "tank", "\u0417\u043D\u0430\u044E, \u0433\u0434\u0435 \u0434\u044B\u0448\u0430\u0442\u044C", "\u0412 \u0438\u043D\u0441\u0442\u0430\u043D\u0441\u0430\u0445 \u043B\u0435\u0447\u0438\u0442 \u043D\u0430 0,8% \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0443", { instregen: 8e-3 }]], ["hp", "per"]);
PT("duelist", ["\u0410\u0437\u0430\u0440\u0442", "#ffb0a0", { dodge: 18, crit: 6, hit: 2 }, { dmg: 0.1, crit: 0.1 }], [
  [12, "\u0412\u044B\u043F\u0430\u0434", "dash", 2.3, 5, 6, "lungeStab", "dashcut", "#ffc8b8", "\u0414\u043B\u0438\u043D\u043D\u044B\u0439, \u0447\u0435\u0441\u0442\u043D\u044B\u0439, \u0432 \u0433\u0440\u0443\u0434\u044C.", { D: 6, w: 1.1, rg: 14 }],
  [15, "\u0424\u0438\u043D\u0442", "blink", 1.8, 10, 8, "dodgeB", "hop", "#ffd8c8", "\u0412\u0440\u0430\u0433 \u0431\u044C\u0451\u0442 \u0442\u0443\u0434\u0430, \u0433\u0434\u0435 \u0432\u0430\u0441 \u0443\u0436\u0435 \u043D\u0435\u0442.", { D: 7, behind: 1, rng: 2.4, rg: 12 }],
  [19, "\u0420\u0438\u043F\u043E\u0441\u0442", "guard", 0, 9, 6, "guardS", "parry", "#ffe0d0", "\u041F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u0431\u0438\u0442\u044C \u0438 \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C.", { t: 0.8, k: 1, ret: 3 }],
  [24, "\u0414\u0443\u044D\u043B\u044C", "proj", 1, 18, 8, "point", "duel", "#ff9080", "\u0412\u044B\u0437\u043E\u0432: \u0446\u0435\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043E\u0442 \u0432\u0430\u0441 +25%, \u0432\u044B \u043E\u0442 \u043D\u0435\u0451 \u221215%.", { r: 0.5, v: 30, L: 16, look: "glove", st: { mark: 10, weak: 10 }, rc: 20 }],
  [30, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043F\u043E\u043A\u043B\u043E\u043D", "strike", 1.2, 45, 20, "lungeStab", "multi", "#ffb090", "\u0414\u0435\u0432\u044F\u0442\u044C \u0443\u043A\u043E\u043B\u043E\u0432 \u0438 \u043F\u043E\u043A\u043B\u043E\u043D.", { rng: 3.4, arc: 1.2, n: 9, dt: 0.13, inv: 1, ult: 1, crit: 0.3, seq: ["lungeStab", "stab", "dag1", "stab"] }]
], [["\u0424\u0435\u0445\u0442\u043E\u0432\u0430\u043B\u044C\u0449\u0438\u043A", "\u041A\u0440\u0430\u0441\u0438\u0432\u043E \u0438 \u0431\u043E\u043B\u044C\u043D\u043E", "crit", "\u0422\u0443\u0448\u0435", "\u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E \u043F\u043E\u043B\u043D\u043E\u0439 \u0436\u0438\u0437\u043D\u0438 \u0432\u0441\u0435\u0433\u0434\u0430 \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439", { firstcrit: 1 }], ["\u0418\u0433\u0440\u043E\u043A", "\u0420\u0438\u0441\u043A\u043E\u0432\u0430\u0442\u044C \u043E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E", "counter", "\u0412\u0430-\u0431\u0430\u043D\u043A", "\u041F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0435\u043A\u0430\u0442\u0430 \u0443\u0440\u043E\u043D +30% \u043D\u0430 \u0434\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B", { rolldmg: 0.3 }], ["\u0427\u0435\u043C\u043F\u0438\u043E\u043D", "\u041E\u0434\u0438\u043D \u043F\u0440\u043E\u0442\u0438\u0432 \u043E\u0434\u043D\u043E\u0433\u043E", "solo", "\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442", "\u0415\u0441\u043B\u0438 \u0432\u0440\u0430\u0433 \u043E\u0434\u0438\u043D, \u0443\u0440\u043E\u043D +20%", { duelk: 0.2 }]], ["agi", "per"]);
PT("genius", ["\u0410\u043D\u0430\u043B\u0438\u0437", "#c8a8ff", { dodge: 18, hurt: 5, hit: 2 }, { dmg: 0.22 }], [
  [12, "\u0420\u0430\u0437\u0431\u043E\u0440", "study", 1.2, 9, 6, "gzLook", "eye", "#d8c0ff", "\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0440\u0430\u0433\u0430 \u0434\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u043C\u044B\u0448\u0446\u044B. \u0412\u0441\u0435 \u0435\u0433\u043E \u043F\u0440\u0438\u0451\u043C\u044B \u0441\u0440\u0430\u0437\u0443 \u0432 \u043F\u0430\u043C\u044F\u0442\u0438 (\u0443 \u0431\u043E\u0441\u0441\u0430 \u2014 \u043F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u0437\u0430 \u0440\u0430\u0437), \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u043E\u043D \u0431\u044C\u0451\u0442 \u0432\u0430\u0441 \u043D\u0430 40% \u0441\u043B\u0430\u0431\u0435\u0435, \u0430 \u0432\u044B \u0435\u0433\u043E \u0447\u0430\u0449\u0435 \u043A\u0440\u0438\u0442\u0443\u0435\u0442\u0435.", { L: 18, t: 12, know: 0.4, kcrit: 0.25, rg: 20 }],
  [15, "\u0417\u0435\u0440\u043A\u0430\u043B\u043E", "mirror", 0, 11, 8, "gzMirror", "duel", "#c0a0ff", "\u041F\u043E\u043B\u0442\u043E\u0440\u044B \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0436\u0434\u0430\u0442\u044C \u0447\u0443\u0436\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u0430. \u041E\u043D \u043F\u0440\u043E\u0439\u0434\u0451\u0442 \u043C\u0438\u043C\u043E, \u0430 \u0432\u0440\u0430\u0433 \u0442\u0443\u0442 \u0436\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0441\u0432\u043E\u0439 \u0436\u0435 \u043F\u0440\u0438\u0451\u043C \u043E\u0431\u0440\u0430\u0442\u043D\u043E: \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0438 \u0431\u0435\u0437 \u043E\u0442\u043A\u0430\u0442\u0430.", { t: 1.6, k: 1.5, rg: 10 }],
  [19, "\u0413\u0434\u0435 \u0442\u043E\u043D\u043A\u043E", "weak", 4.4, 12, 8, "gzWeak", "break", "#d0b0ff", "\u0428\u0430\u0433 \u0437\u0430 \u0441\u043F\u0438\u043D\u0443 \u0438 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440 \u0432 \u0441\u043B\u0430\u0431\u043E\u0435 \u043C\u0435\u0441\u0442\u043E. \u0422\u0440\u0438 \u043F\u0440\u0438\u0451\u043C\u0430 \u0432 \u044F\u0447\u0435\u0439\u043A\u0430\u0445 \xAB\u0410\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u0438\xBB \u0441\u043D\u043E\u0432\u0430 \u0433\u043E\u0442\u043E\u0432\u044B.", { D: 13, rng: 3.4, crit: 0.5, kb: 7, rc: 25, ra: 0.8 }],
  [24, "\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043F\u043E\u0447\u0435\u0440\u043A", "sign", 0, 20, 12, "gzSign", "multi", "#b890ff", "\u0412\u0441\u0435 \u043F\u0440\u0438\u0451\u043C\u044B \u0438\u0437 \u044F\u0447\u0435\u0435\u043A \u043F\u043E\u0434\u0440\u044F\u0434, \u043E\u0434\u043D\u0438\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435\u043C: \u0431\u0435\u0437 \u043E\u0442\u043A\u0430\u0442\u0430 \u0438 \u0431\u0435\u0437 \u0446\u0435\u043D\u044B.", { k: 1.15, rc: 30 }],
  [30, "\u0413\u0435\u043D\u0438\u0439", "buff", 0, 55, 20, "gzGenius", "eye", "#e0c8ff", "\u0414\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0451\u043C\u044B \u043D\u0435 \u0437\u043D\u0430\u044E\u0442 \u043E\u0442\u043A\u0430\u0442\u0430, \u043C\u0430\u043D\u044B \u0438 \u0440\u0430\u0441\u043F\u043B\u0430\u0442\u044B. \u0423\u0440\u043E\u043D +25%, \u043A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u0435\u0442\u0438\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E \u0432\u0430\u043C \u043C\u0438\u043C\u043E.", { t: 12, ult: 1, gen: 1, evade: 0.35, buff: { dmg: 0.25, spd: 0.2 } }]
], [["\u041F\u0430\u043C\u044F\u0442\u044C", "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043B\u0443\u0447\u0448\u0435 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u0430", "resource", "\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0430\u044F", "\xAB\u0410\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u044F\xBB \u043F\u043E\u043C\u043D\u0438\u0442 \u0442\u0440\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u043F\u0440\u0438\u0451\u043C\u0430 \u0438 \u0431\u044C\u0451\u0442 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { copyk: 0.5 }], ["\u0420\u0435\u0430\u043A\u0446\u0438\u044F", "\u041D\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u0442\u044C\u0441\u044F \u0434\u0432\u0430\u0436\u0434\u044B", "counter", "\u0423\u0436\u0435 \u0432\u0438\u0434\u0435\u043B", "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u0442\u043E\u0433\u043E \u0436\u0435 \u0432\u0440\u0430\u0433\u0430 \u043D\u0430 25% \u0441\u043B\u0430\u0431\u0435\u0435", { seen: 0.25 }], ["\u0418\u043C\u043F\u0440\u043E\u0432\u0438\u0437\u0430\u0446\u0438\u044F", "\u041D\u0438\u043A\u0430\u043A\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0430", "burst", "\u0418\u043D\u0430\u0447\u0435", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u043D\u0430\u0432\u044B\u043A \u043F\u043E\u0434\u0440\u044F\u0434 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u043D\u0430 10%", { variety: 0.1 }]], ["agi", "str"]);
PT("shieldw", ["\u041D\u0430\u043F\u043E\u0440", "#ffd070", { hit: 5, hurt: 3, block: 6 }, { dmg: 0.12, def: 0.08 }], [
  [12, "\u0411\u0440\u043E\u0441\u043E\u043A \u0449\u0438\u0442\u0430", "proj", 1.7, 7, 6, "throwOver", "shield", "#ffe0a0", "\u041B\u0435\u0442\u0438\u0442, \u0437\u0432\u0435\u043D\u0438\u0442, \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F.", { r: 0.7, v: 22, L: 14, chain: 4, look: "shield", rg: 14 }],
  [15, "\u0422\u0430\u0440\u0430\u043D", "dash", 2.3, 9, 8, "shoulderRam", "wall", "#ffc870", "\u0429\u0438\u0442\u043E\u043C \u0432\u043F\u0435\u0440\u0451\u0434, \u0438 \u043F\u0443\u0441\u0442\u044C \u0440\u0430\u0441\u0441\u0442\u0443\u043F\u0430\u044E\u0442\u0441\u044F.", { D: 10, w: 2.2, st: { stun: 1 }, rg: 10 }],
  [19, "\u041F\u0440\u044B\u0436\u043E\u043A \u0449\u0438\u0442\u043E\u043C", "leap", 3, 12, 10, "batSlam", "leap", "#ffb850", "\u0421\u0432\u0435\u0440\u0445\u0443 \u0432\u043D\u0438\u0437 \u0432\u0441\u0435\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C\u044E.", { r: 3.6, D: 9, h: 3, st: { stun: 0.8 }, rc: 25 }],
  [24, "\u041A\u0440\u043E\u043C\u043A\u0430", "spin", 1, 13, 10, "spinTail", "whirl", "#ffd890", "\u0429\u0438\u0442 \u043E\u0441\u0442\u0440\u044B\u0439, \u0435\u0441\u043B\u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E.", { r: 3.6, n: 6, dt: 0.2, kb: 4, rc: 30, st: { bleed: 4 } }],
  [30, "\u041A\u0443\u043F\u043E\u043B", "zone", 1, 60, 26, "shieldOver", "shield2", "#fff0c0", "\u0421\u0432\u0435\u0442 \u0449\u0438\u0442\u0430 \u043D\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u0441\u0432\u043E\u0438\u0445.", { r: 7, dur: 10, dt: 0.8, look: "dome", ult: 1, buff: { def: 0.45, dmg: 0.2 }, heal: 0.02 }]
], [["\u041D\u0430\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435", "\u0429\u0438\u0442 \u2014 \u044D\u0442\u043E \u043E\u0440\u0443\u0436\u0438\u0435", "burst", "\u041E\u0441\u0442\u0440\u044B\u0439 \u043A\u0440\u0430\u0439", "\u0423\u0440\u043E\u043D \u0440\u0430\u0441\u0442\u0451\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0432\u0430\u0448\u0435\u0439 \u0431\u0440\u043E\u043D\u0451\u0439", { armdmg: 0.3 }], ["\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440", "\u0421\u0442\u0440\u043E\u0439 \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439", "party", "\u0421\u043E\u043C\u043A\u043D\u0443\u0442\u044C \u0440\u044F\u0434\u044B", "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u221210% \u0443\u0440\u043E\u043D\u0430", { aura: 0.1 }], ["\u041A\u0443\u0437\u043D\u0435\u0447\u043D\u044B\u0439 \u043F\u0440\u0435\u0441\u0441", "\u0412\u0430\u043B\u0438\u0442\u044C \u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u044C", "control", "\u041B\u0435\u0436\u0430\u0442\u044C!", "\u041E\u0433\u043B\u0443\u0448\u0435\u043D\u0438\u044F \u0434\u043B\u044F\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0434\u043E\u043B\u044C\u0448\u0435", { ctl: 0.5 }]], ["str", "def"]);
PT("apostle", ["\u0411\u043E\u043B\u044C", "#c83a5a", { hurt: 10 }, { dmg: 0.35 }, 2], [
  [12, "\u041F\u043E\u0440\u0435\u0437 \u043B\u0430\u0434\u043E\u043D\u0438", "proj", 2, 5, 0, "castFwd", "drain", "#e05a7a", "\u0421\u0432\u043E\u0435\u0439 \u043A\u0440\u043E\u0432\u044C\u044E. \u0421\u0442\u043E\u0438\u0442 4% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", { r: 0.5, v: 22, L: 16, look: "blood", cost: 0.04, st: { bleed: 5 }, rg: 15 }],
  [15, "\u041E\u0431\u0449\u0430\u044F \u0440\u0430\u043D\u0430", "zone", 0.8, 14, 0, "castUp", "scales", "#d04a6a", "\u0412\u0440\u0430\u0433\u0438 \u0432 \u043A\u0440\u0443\u0433\u0435 \u0434\u0435\u043B\u044F\u0442 \u0432\u0430\u0448\u0443 \u0431\u043E\u043B\u044C.", { r: 5, dur: 7, dt: 0.7, st: { weak: 1.4 }, rg: 10 }],
  [19, "\u041F\u043E\u043A\u0430\u044F\u043D\u0438\u0435", "heal", 1.5, 15, 0, "kneelPray", "heal", "#ff9ab0", "\u0411\u043E\u043B\u044C \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0438\u043B\u0443 \u0436\u0438\u0442\u044C.", { self: 1, r: 1, rc: 25, ra: 2 }],
  [24, "\u0422\u0435\u0440\u043D\u043E\u0432\u044B\u0439 \u0432\u0435\u043D\u0435\u0446", "orbit", 0.8, 18, 0, "rage", "orbit", "#b02a4a", "\u0428\u0438\u043F\u044B \u043A\u0440\u0443\u0436\u0430\u0442 \u0438 \u0440\u0432\u0443\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u0440\u044F\u0434\u043E\u043C.", { t: 12, r: 3.6, dt: 0.5, look: "thorn", buff: { thorn: 0.2 } }],
  [30, "\u0420\u0430\u0432\u043D\u043E\u0432\u0435\u0441\u0438\u0435", "aoe", 4, 55, 0, "castUp", "scales", "#ff3a5a", "\u0412\u0441\u0451, \u0447\u0442\u043E \u0432\u0430\u043C \u043F\u0440\u0438\u0447\u0438\u043D\u0438\u043B\u0438, \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0440\u0430\u0437\u043E\u043C.", { r: 10, wind: 0.6, kb: 6, pain: 2.4, ult: 1, big: 1 }]
], [["\u041C\u0443\u0447\u0435\u043D\u0438\u043A", "\u0422\u0435\u0440\u043F\u0435\u0442\u044C", "tank", "\u0415\u0449\u0451 \u043D\u0435\u043C\u043D\u043E\u0433\u043E", "\u0420\u0430\u0437 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u044B \u043C\u0438\u043D\u0443\u0442\u044B \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { laststand: 0.5 }], ["\u0412\u043E\u0437\u0434\u0430\u044F\u043D\u0438\u0435", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0442\u044C", "thorns", "\u0421 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u0430\u043C\u0438", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0442\u0440\u0435\u0442\u044C \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u043D\u0430", { thorn: 0.33 }], ["\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0439 \u0437\u0430\u0432\u0435\u0442", "\u041F\u043B\u0430\u0442\u0438\u0442\u044C \u0441\u043E\u0431\u043E\u0439", "sustain", "\u0412\u044B\u0433\u043E\u0434\u043D\u044B\u0439 \u043E\u0431\u043C\u0435\u043D", "\u041D\u0430\u0432\u044B\u043A\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0441\u0442\u043E\u044F\u0442 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F, \u043D\u0430 40% \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { bloodk: 0.4 }]], ["hp", "def"]);
PT("pacifist", ["\u041F\u043E\u043A\u043E\u0439", "#f4f0ff", { sec: 5, heal: 6, hit: -3 }, { heal: 0.3, def: 0.2 }, -1], [
  [12, "\u0422\u0451\u043F\u043B\u044B\u0435 \u0440\u0443\u043A\u0438", "heal", 1.6, 6, 6, "offerHand", "heal", "#fff0f0", "\u041F\u0440\u043E\u0441\u0442\u043E \u043F\u043E\u043C\u043E\u0447\u044C.", { r: 9, rg: 8 }],
  [15, "\u0423\u0441\u044B\u043F\u0438\u0442\u044C", "aoe", 0, 14, 10, "castUp", "mute", "#d8e0ff", "\u0412\u0440\u0430\u0433\u0438 \u0440\u044F\u0434\u043E\u043C \u0437\u0430\u0441\u044B\u043F\u0430\u044E\u0442. \u0411\u0443\u0434\u0438\u0442\u044C \u043D\u0435 \u043D\u0430\u0434\u043E.", { r: 6, st: { stun: 3.5 } }],
  [19, "\u041D\u0435 \u043D\u0430\u0434\u043E", "guard", 0, 12, 6, "offerHand", "shield2", "#ffffff", "\u0423\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u0438 \u0434\u0440\u0443\u0437\u044C\u044F\u043C \u043F\u043E\u0447\u0442\u0438 \u0438\u0441\u0447\u0435\u0437\u0430\u0435\u0442.", { t: 5, k: 0.7, party: 1, rc: 20 }],
  [24, "\u0421\u0435\u043C\u0435\u043D\u0430", "zone", 0, 18, 12, "pick", "soup", "#d0ffc0", "\u0422\u0430\u043C, \u0433\u0434\u0435 \u0432\u044B \u043F\u0440\u043E\u0448\u043B\u0438, \u0432\u044B\u0440\u0430\u0441\u0442\u0430\u0435\u0442 \u0441\u0430\u0434 \u0438 \u043B\u0435\u0447\u0438\u0442.", { r: 6, dur: 14, look: "garden", heal: 0.03, buff: { spd: 0.15 } }],
  [30, "\u041C\u0438\u0440", "zone", 0, 60, 30, "castUp", "dove", "#ffffff", "\u0414\u0435\u0441\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0437\u0434\u0435\u0441\u044C \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0443\u0434\u0430\u0440\u0438\u0442\u044C.", { r: 10, dur: 10, peace: 1, heal: 0.04, look: "garden", ult: 1, ra: 0.5 }]
], [["\u0414\u0440\u0443\u0433 \u0432\u0441\u0435\u043C", "\u0411\u0435\u0440\u0435\u0447\u044C", "support", "\u041F\u043E\u043B\u043D\u0430\u044F \u0447\u0430\u0448\u0430", "\u041B\u0435\u0447\u0435\u043D\u0438\u0435 \u0441\u0432\u0435\u0440\u0445 \u043C\u0435\u0440\u044B \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0449\u0438\u0442\u043E\u043C", { overheal: 0.6 }], ["\u0421\u0442\u0440\u0430\u043D\u043D\u0438\u043A", "\u0423\u0445\u043E\u0434\u0438\u0442\u044C", "speed", "\u0412\u0435\u0442\u0435\u0440 \u0432 \u0441\u043F\u0438\u043D\u0443", "\u0412\u043D\u0435 \u0431\u043E\u044F \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C +25%", { peacespd: 0.25 }], ["\u0413\u043E\u0441\u0442\u044C", "\u0411\u044B\u0442\u044C \u0436\u0435\u043B\u0430\u043D\u043D\u044B\u043C", "gold", "\u0421\u0432\u043E\u0438 \u043B\u044E\u0434\u0438", "\u041D\u0430\u0433\u0440\u0430\u0434\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u044F +40%", { questk: 0.4 }]], ["cha", "int"]);
PT("merchantc", ["\u0421\u0434\u0435\u043B\u043A\u0430", "#ffd84a", { kill: 15, hit: 2 }, { luck: 0.3, dmg: 0.1 }], [
  [12, "\u041A\u043E\u0448\u0435\u043B\u0451\u043A \u0432 \u043B\u043E\u0431", "proj", 2.3, 6, 4, "throwOver", "coin", "#ffe070", "\u0422\u044F\u0436\u0451\u043B\u044B\u0439. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E.", { r: 0.45, v: 24, L: 16, look: "coin", gold: 5, st: { stun: 0.7 }, rg: 14 }],
  [15, "\u041D\u0430\u0451\u043C\u043D\u0438\u043A", "orbit", 1, 20, 8, "point", "friends", "#ffd890", "\u0414\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0447\u0443\u0436\u043E\u0439 \u043C\u0435\u0447 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0437\u0430 \u0432\u0430\u0441.", { t: 16, r: 6, dt: 0.9, look: "ghost", gold: 15 }],
  [19, "\u0420\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430", "aoe", 2.4, 11, 8, "cheer", "coin", "#ffc830", "\u0412\u0441\u0451 \u0434\u043E\u043B\u0436\u043D\u043E \u0443\u0439\u0442\u0438! \u0412\u0440\u0430\u0433\u0438 \u2014 \u043F\u0435\u0440\u0432\u044B\u043C\u0438.", { r: 5.5, kb: 10, rc: 25, ra: 1 }],
  [24, "\u0421\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0430", "buff", 0, 24, 8, "interact", "scroll", "#fff0a0", "\u0429\u0438\u0442 \u043D\u0430 30% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F. \u041C\u0435\u043B\u043A\u0438\u0439 \u0448\u0440\u0438\u0444\u0442 \u043D\u0435 \u0447\u0438\u0442\u0430\u0439\u0442\u0435.", { t: 12, party: 1, shield: 0.3, gold: 25 }],
  [30, "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u0435\u043A", "rain", 1.7, 50, 10, "castUp", "coin", "#ffdf40", "\u041C\u0435\u0448\u043E\u043A \u043E\u043F\u0440\u043E\u043A\u0438\u043D\u0443\u043B\u0441\u044F. \u041C\u0435\u0448\u043E\u043A \u0431\u044B\u043B \u0431\u043E\u043B\u044C\u0448\u043E\u0439.", { r: 2.2, R: 8, n: 30, dt: 0.1, D: 16, look: "coin", gold: 60, ult: 1 }]
], [["\u041A\u0430\u043F\u0438\u0442\u0430\u043B", "\u0414\u0435\u043D\u044C\u0433\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442", "gold", "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0434\u0435\u043D\u044C\u0433\u0438", "\u0423\u0440\u043E\u043D \u0440\u0430\u0441\u0442\u0451\u0442 \u0441 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u043E\u043C, \u0434\u043E +30%", { golddmg: 0.3 }], ["\u0421\u0432\u044F\u0437\u0438", "\u0421\u0432\u043E\u0438 \u043B\u044E\u0434\u0438 \u0432\u0435\u0437\u0434\u0435", "party", "\u041F\u0440\u043E\u0446\u0435\u043D\u0442", "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 +20% \u043C\u043E\u043D\u0435\u0442, \u0438 \u0432\u044B \u0441 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0434\u0435\u043B\u043A\u0438 \u0442\u043E\u0436\u0435", { pcoin: 0.2 }], ["\u0427\u0443\u0442\u044C\u0451 \u043D\u0430 \u0442\u043E\u0432\u0430\u0440", "\u041D\u0430\u0445\u043E\u0434\u0438\u0442\u044C", "luck", "\u0420\u0435\u0434\u043A\u043E\u0441\u0442\u044C", "\u0420\u0435\u0434\u043A\u0430\u044F \u0434\u043E\u0431\u044B\u0447\u0430 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0442\u0440\u0435\u0442\u044C \u0447\u0430\u0449\u0435", { luck: 0.33 }]], ["luck", "cha"]);
PT("necrop", ["\u0428\u0451\u043F\u043E\u0442", "#8aff9a", { kill: 18, hit: 2, cast: 5 }, { mag: 0.2 }], [
  [12, "\u041A\u043E\u0441\u0442\u044F\u043D\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u0430", "proj", 2.1, 5, 8, "castFwd", "bone", "#d0ffd8", "\u041F\u043E\u0437\u0430\u0438\u043C\u0441\u0442\u0432\u043E\u0432\u0430\u043D\u0430.", { r: 0.4, v: 24, L: 20, look: "bone", st: { slow: 2 }, rg: 10 }],
  [15, "\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u0440\u0443\u043A\u0438", "zone", 0.8, 12, 12, "castUp", "grab", "#a0ffb0", "\u0418\u0437 \u0437\u0435\u043C\u043B\u0438 \u0442\u044F\u043D\u0443\u0442\u0441\u044F \u0440\u0443\u043A\u0438 \u0438 \u0434\u0435\u0440\u0436\u0430\u0442.", { r: 3.6, dur: 6, dt: 0.6, D: 13, look: "hands", st: { root: 1.2 }, rg: 10 }],
  [19, "\u041F\u043E\u0434\u043D\u044F\u0442\u044C", "orbit", 1.2, 18, 18, "castUp", "skull", "#8aff9a", "\u0421\u043A\u0435\u043B\u0435\u0442-\u0442\u0435\u043B\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C. \u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440 \u0441\u043A\u0432\u0435\u0440\u043D\u044B\u0439.", { t: 18, r: 7, dt: 0.9, look: "ghost", rc: 25 }],
  [24, "\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043E\u0441\u0442\u0430\u0442\u043E\u043A", "beam", 1, 14, 16, "castFwd", "drain", "#70e890", "\u0422\u044F\u043D\u0435\u0442 \u0436\u0438\u0437\u043D\u044C \u0443 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043B\u0438\u043D\u0438\u0438.", { L: 13, w: 1.8, n: 6, dt: 0.25, leech: 0.6, rc: 25 }],
  [30, "\u041D\u043E\u0447\u044C \u043C\u0451\u0440\u0442\u0432\u044B\u0445", "zone", 1.8, 60, 40, "castUp", "skull", "#60ff80", "\u0417\u0435\u043C\u043B\u044F \u0432\u0441\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u0442 \u0432\u0441\u0435\u0445, \u043A\u043E\u0433\u043E \u043F\u0440\u0438\u043D\u044F\u043B\u0430.", { r: 9, dur: 9, dt: 0.5, D: 14, look: "hands", leech: 0.1, ult: 1, st: { slow: 1.5, weak: 2 } }]
], [["\u0421\u0432\u0438\u0442\u0430", "\u041D\u0435 \u0445\u043E\u0434\u0438\u0442\u044C \u043E\u0434\u043D\u043E\u043C\u0443", "party", "\u0415\u0449\u0451 \u043E\u0434\u0438\u043D", "\u041F\u0440\u0438\u0437\u0432\u0430\u043D\u043D\u044B\u0435 \u0431\u044C\u044E\u0442 \u0432\u0434\u0432\u043E\u0435 \u0447\u0430\u0449\u0435", { petk: 1 }], ["\u0423\u0432\u044F\u0434\u0430\u043D\u0438\u0435", "\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u0438 \u0432\u0435\u0440\u043D\u043E", "dot", "\u0414\u043E \u043A\u043E\u0441\u0442\u0435\u0439", "\u041E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u043D\u044B\u0435 \u0432\u0440\u0430\u0433\u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 +25% \u0443\u0440\u043E\u043D\u0430", { dotted: 0.25 }], ["\u041F\u043E\u0440\u043E\u0433", "\u0421\u0442\u043E\u044F\u0442\u044C \u043C\u0435\u0436\u0434\u0443", "sustain", "\u041D\u0435 \u0432 \u043F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0437", "\u0420\u0430\u0437 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u044B \u043C\u0438\u043D\u0443\u0442\u044B \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 40% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { laststand: 0.4 }]], ["int", "hp"]);
PT("night", ["\u041C\u0440\u0430\u043A", "#7a7af0", { hit: 3, crit: 4, sec: 2 }, { dmg: 0.15, mag: 0.1 }], [
  [12, "\u041B\u0443\u043D\u043D\u044B\u0439 \u0441\u0435\u0440\u043F", "proj", 2, 5, 7, "gsw1", "moon", "#a8a8ff", "\u041A\u0443\u0441\u043E\u043A \u043B\u0443\u043D\u044B, \u043E\u0441\u0442\u0440\u044B\u0439 \u0441 \u043E\u0434\u043D\u043E\u0433\u043E \u043A\u0440\u0430\u044F.", { r: 1, v: 22, L: 15, pierce: 1, look: "arc", rg: 12 }],
  [15, "\u041F\u0440\u044B\u0436\u043E\u043A \u0432 \u0442\u0435\u043D\u044C", "blink", 1.9, 9, 8, "dag3", "portal", "#8080e0", "\u0418\u0437 \u043E\u0434\u043D\u043E\u0439 \u0442\u0435\u043D\u0438 \u0432 \u0434\u0440\u0443\u0433\u0443\u044E.", { D: 12, behind: 1, rng: 2.6, rg: 12 }],
  [19, "\u0411\u0435\u0437 \u0437\u0432\u0451\u0437\u0434", "zone", 0.7, 14, 14, "castUp", "hide", "#5050c0", "\u041A\u043B\u043E\u0447\u043E\u043A \u0442\u0435\u043C\u043D\u043E\u0442\u044B: \u0432\u0440\u0430\u0433\u0438 \u0441\u043B\u0435\u043F\u043D\u0443\u0442, \u0432\u044B \u0431\u044C\u0451\u0442\u0435 \u0442\u043E\u0447\u043D\u0435\u0435.", { r: 5, dur: 7, dt: 0.7, buff: { crit: 0.2 }, st: { weak: 1.4 } }],
  [24, "\u041F\u043E\u0446\u0435\u043B\u0443\u0439 \u043D\u043E\u0447\u0438", "strike", 3.4, 12, 10, "kat4", "drain", "#b090ff", "\u0417\u0430\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0435\u043F\u043B\u043E.", { rng: 3.2, arc: 1.8, wind: 0.24, leech: 0.4, rc: 30, ra: 1.2 }],
  [30, "\u041F\u043E\u043B\u043D\u043E\u043B\u0443\u043D\u0438\u0435", "rain", 2, 50, 26, "castUp", "moon", "#d0d0ff", "\u041B\u0443\u043D\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043B\u0438\u0437\u043A\u043E.", { r: 2.8, R: 8, n: 14, dt: 0.2, D: 16, look: "moon", ult: 1, st: { slow: 2 } }]
], [["\u041B\u0443\u043D\u0430", "\u0421\u0438\u043B\u0430 \u043D\u043E\u0447\u0438", "magic", "\u0412\u0441\u0435\u0433\u0434\u0430 \u043D\u043E\u0447\u044C", "\u041D\u043E\u0447\u043D\u043E\u0439 \u043F\u0440\u0438\u0440\u043E\u0441\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0438 \u0434\u043D\u0451\u043C, \u043D\u0430\u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443", { dayn: 0.5 }], ["\u0425\u0438\u0449\u043D\u0438\u043A", "\u041E\u0445\u043E\u0442\u0438\u0442\u044C\u0441\u044F", "execute", "\u0413\u043E\u043B\u043E\u0434", "\u0423\u0431\u0438\u0439\u0441\u0442\u0432\u0430 \u043B\u0435\u0447\u0430\u0442 \u043D\u0430 8% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { killheal: 0.08 }], ["\u0421\u043E\u043D", "\u0411\u044B\u0442\u044C \u043D\u0435\u0443\u043B\u043E\u0432\u0438\u043C\u044B\u043C", "counter", "\u041F\u043E\u043B\u0443\u043C\u0440\u0430\u043A", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0441\u0435\u0434\u044C\u043C\u043E\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E \u0432\u0430\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E", { dodgep: 0.14 }]], ["agi", "int"]);
PT("marathon", ["\u0420\u0430\u0437\u0431\u0435\u0433", "#a8ffe0", { run: 7, hit: 2 }, { dmg: 0.25, spd: 0.1 }, 10], [
  [12, "\u041F\u043E\u0434\u043A\u0430\u0442", "dash", 1.9, 5, 5, "slide", "dashcut", "#c0ffe8", "\u041F\u043E\u0434 \u043D\u043E\u0433\u0430\u043C\u0438, \u0430 \u043F\u043E\u0442\u043E\u043C \u0441\u0437\u0430\u0434\u0438.", { D: 8, w: 1.4, st: { slow: 3 }, rg: 15 }],
  [15, "\u041F\u043E\u043F\u0443\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440", "buff", 0, 16, 8, "cheer", "wind", "#b0fff0", "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0431\u0435\u0436\u0438\u0442 \u043D\u0430 \u0442\u0440\u0435\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435.", { t: 8, party: 1, buff: { spd: 0.3 } }],
  [19, "\u0421 \u0440\u0430\u0437\u0431\u0435\u0433\u0430", "leap", 3.4, 10, 8, "dropKick", "leap", "#90f0d0", "\u0414\u0432\u0443\u043C\u044F \u043D\u043E\u0433\u0430\u043C\u0438. \u0427\u0435\u043C \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0431\u0435\u0436\u0430\u043B\u0438, \u0442\u0435\u043C \u0445\u0443\u0436\u0435 \u0432\u0440\u0430\u0433\u0443.", { r: 2.8, D: 11, h: 2, kb: 14, rc: 25, ra: 1.5 }],
  [24, "\u041F\u044F\u0442\u044C \u043C\u0435\u0441\u0442 \u0441\u0440\u0430\u0437\u0443", "strike", 0.9, 14, 10, "kick", "multi", "#a0ffe8", "\u0423\u0441\u043F\u0435\u0442\u044C \u043A\u043E \u0432\u0441\u0435\u043C.", { rng: 6, arc: 6.3, n: 9, dt: 0.12, inv: 1, jump: 1, rc: 30, seq: ["kick", "jab", "cross", "kick"] }],
  [30, "\u0417\u0432\u0443\u043A\u043E\u0432\u043E\u0439 \u0431\u0430\u0440\u044C\u0435\u0440", "dash", 5.5, 45, 16, "dashPunch", "wind", "#e0ffff", "\u0425\u043B\u043E\u043F\u043E\u043A \u0441\u043B\u044B\u0448\u043D\u043E \u0443\u0436\u0435 \u043F\u043E\u0441\u043B\u0435.", { D: 24, w: 3, ult: 1, ra: 1.2, kb: 14, st: { stun: 1.5 } }]
], [["\u0421\u043F\u0440\u0438\u043D\u0442", "\u0415\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435", "speed", "\u041D\u0435 \u0434\u043E\u0433\u043E\u043D\u044F\u0442", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0443\u0440\u043E\u043D", { spddmg: 0.5 }], ["\u0412\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u044C", "\u0415\u0449\u0451 \u0434\u043E\u043B\u044C\u0448\u0435", "sustain", "\u0412\u0442\u043E\u0440\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435", "\u041D\u0430 \u0431\u0435\u0433\u0443 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u0435 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F", { runregen: 0.012 }], ["\u0418\u043D\u0435\u0440\u0446\u0438\u044F", "\u0415\u0449\u0451 \u0442\u044F\u0436\u0435\u043B\u0435\u0435", "burst", "\u041D\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442", "\u041F\u043E\u0441\u043B\u0435 \u0440\u044B\u0432\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0443\u0434\u0430\u0440 \u0432\u0434\u0432\u043E\u0435 \u0441\u0438\u043B\u044C\u043D\u0435\u0435", { dashdbl: 1 }]], ["agi", "hp"]);
PT("talker", ["\u0422\u043E\u0441\u0442\u044B", "#ffc86a", { sec: 2.5, hit: 2, kill: 6 }, { dmg: 0.1, def: 0.06 }], [
  [12, "\u041A\u0440\u0443\u0436\u043A\u043E\u0439", "strike", 2.2, 6, 5, "hook", "mug", "#ffd890", "\u0414\u0440\u0443\u0436\u0435\u0441\u043A\u0438. \u041F\u043E \u0433\u043E\u043B\u043E\u0432\u0435.", { rng: 2.3, arc: 1.3, wind: 0.16, st: { stun: 0.8 }, rg: 12 }],
  [15, "\u0410\u043D\u0435\u043A\u0434\u043E\u0442", "aoe", 0.6, 12, 8, "cheer", "chat", "#fff0b0", "\u0412\u0440\u0430\u0433\u0438 \u0441\u043C\u0435\u044E\u0442\u0441\u044F. \u0418\u043B\u0438 \u043F\u043B\u0430\u0447\u0443\u0442. \u041D\u043E \u043D\u0435 \u0431\u044C\u044E\u0442.", { r: 6, st: { stun: 1.6, weak: 4 }, rg: 10 }],
  [19, "\u0417\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F", "zone", 0, 18, 12, "lute", "lute", "#ffd070", "\u041F\u0435\u0441\u043D\u044F: \u0434\u0440\u0443\u0437\u044C\u044F \u0440\u044F\u0434\u043E\u043C \u0431\u044C\u044E\u0442 \u0438 \u0445\u043E\u0434\u044F\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435.", { r: 8, dur: 12, look: "notes", buff: { dmg: 0.15, spd: 0.12 } }],
  [24, "\u041F\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439", "heal", 2.2, 16, 12, "holdMug", "potion", "#ffb850", "\u041D\u0430 \u043F\u043E\u0441\u043E\u0448\u043E\u043A. \u041B\u0435\u0447\u0438\u0442 \u0432\u0441\u0435\u0445, \u0441\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u0443\u0440\u043D\u043E\u0435.", { r: 10, cleanse: 1, rc: 25, ra: 1 }],
  [30, "\u0412\u0441\u0435 \u0441\u044E\u0434\u0430!", "buff", 0, 55, 20, "cheer", "friends", "#ffe090", "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 15 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043B\u0435\u0433\u0435\u043D\u0434\u043E\u0439.", { t: 15, party: 1, ult: 1, shield: 0.2, buff: { dmg: 0.3, def: 0.2, spd: 0.15, crit: 0.1 } }]
], [["\u0422\u0430\u043C\u0430\u0434\u0430", "\u0413\u043E\u0432\u043E\u0440\u0438\u0442\u044C \u0437\u0430 \u0432\u0441\u0435\u0445", "support", "\u0414\u043E \u0434\u043D\u0430", "\u0423\u0441\u0438\u043B\u0435\u043D\u0438\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0434\u043B\u044F\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0434\u043E\u043B\u044C\u0448\u0435", { buffdur: 0.5 }], ["\u0417\u0430\u0432\u043E\u0434\u0438\u043B\u0430", "\u041D\u0430\u0447\u0438\u043D\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u043C", "party", "\u041F\u043E\u043B\u043D\u044B\u0439 \u0441\u0442\u043E\u043B", "\u0417\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0434\u0440\u0443\u0433\u0430 \u0440\u044F\u0434\u043E\u043C \u0443\u0440\u043E\u043D +6%", { friendk: 0.06 }], ["\u0421\u0432\u043E\u0439 \u043F\u0430\u0440\u0435\u043D\u044C", "\u041D\u0440\u0430\u0432\u0438\u0442\u044C\u0441\u044F", "gold", "\u0412\u0441\u0451 \u0437\u0430 \u0441\u0447\u0451\u0442 \u0437\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u044F", "\u0417\u0435\u043B\u044C\u044F \u0438 \u0435\u0434\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u0432\u0434\u0432\u043E\u0435 \u0434\u043E\u043B\u044C\u0448\u0435", { potk: 1 }]], ["cha", "hp"]);
PT("poly", ["\u0410\u0440\u0441\u0435\u043D\u0430\u043B", "#ffe0ff", { cast: 10, hit: 3 }, { dmg: 0.18 }], [
  [12, "\u041A\u043E\u043F\u044C\u0451 \u0438\u0437-\u0437\u0430 \u0441\u043F\u0438\u043D\u044B", "beam", 2.2, 5, 6, "spr1", "spear", "#f0e0ff", "\u041E\u0442\u043A\u0443\u0434\u0430 \u043E\u043D\u043E \u0442\u0430\u043C?", { L: 8, w: 1.3, wind: 0.16, rg: 10 }],
  [15, "\u0413\u0440\u0430\u0434 \u043D\u043E\u0436\u0435\u0439", "proj", 0.8, 7, 8, "throwOver", "fan", "#ffe8ff", "\u041A\u0430\u0440\u043C\u0430\u043D\u043E\u0432 \u043C\u043D\u043E\u0433\u043E.", { n: 8, spread: 1.2, r: 0.25, v: 26, L: 13, look: "knife", rg: 10 }],
  [19, "\u041C\u043E\u043B\u043E\u0442 \u0438\u0437 \u0432\u043E\u0437\u0434\u0443\u0445\u0430", "leap", 3.2, 10, 10, "leapSm", "hammer", "#ffd8f8", "\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u2014 \u0432\u043E\u0432\u0440\u0435\u043C\u044F \u043F\u043E\u0434\u0445\u0432\u0430\u0442\u0438\u0442\u044C.", { r: 3.6, D: 9, h: 3, kb: 8, st: { stun: 1 }, rc: 20 }],
  [24, "\u0421\u043C\u0435\u043D\u0430 \u0445\u0432\u0430\u0442\u0430", "strike", 0.95, 13, 10, "slash1", "arsenal", "#f8d0ff", "\u0428\u0435\u0441\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u0448\u0435\u0441\u0442\u044C\u044E \u043E\u0440\u0443\u0436\u0438\u044F\u043C\u0438.", { rng: 3.2, arc: 2, n: 6, dt: 0.2, rc: 30, seq: ["slash1", "kat2", "spr2", "ham1", "dag4", "gsw2"] }],
  [30, "\u041E\u0440\u0443\u0436\u0435\u0439\u043D\u0430\u044F", "rain", 1.9, 50, 26, "castUp", "arsenal", "#ffffff", "\u0412\u0441\u0451, \u0447\u0435\u043C \u0432\u044B \u043A\u043E\u0433\u0434\u0430-\u043B\u0438\u0431\u043E \u0434\u0440\u0430\u043B\u0438\u0441\u044C, \u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043D\u0435\u0431\u0430.", { r: 2, R: 8, n: 26, dt: 0.13, D: 16, look: "mixed", ult: 1 }]
], [["\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u0442\u0432\u043E", "\u0420\u0443\u043A\u0438 \u043F\u043E\u043C\u043D\u044F\u0442", "weapon", "\u041B\u044E\u0431\u0430\u044F \u0440\u0443\u043A\u043E\u044F\u0442\u044C", "\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u0442\u0432\u043E \u0432\u0441\u0435\u0445 \u0432\u0438\u0434\u043E\u0432 \u043E\u0440\u0443\u0436\u0438\u044F \u0440\u0430\u0441\u0442\u0451\u0442 \u0432\u0442\u0440\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435", { mastk: 2 }], ["\u0420\u0430\u0437\u043D\u043E\u043E\u0431\u0440\u0430\u0437\u0438\u0435", "\u041D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u044C\u0441\u044F", "burst", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0438\u043D\u0430\u0447\u0435", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u043D\u0430\u0432\u044B\u043A \u043F\u043E\u0434\u0440\u044F\u0434 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043D\u0430 12%", { variety: 0.12 }], ["\u0417\u0430\u043F\u0430\u0441", "\u0412\u0441\u0435\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432", "resource", "\u0415\u0449\u0451 \u0432 \u0441\u0430\u043F\u043E\u0433\u0435", "\u041E\u0442\u043A\u0430\u0442\u044B \u043D\u0430 15% \u043A\u043E\u0440\u043E\u0447\u0435", { cdr: 0.15 }]], ["agi", "str"]);
PT("gourmet", ["\u0410\u043F\u043F\u0435\u0442\u0438\u0442", "#ff9a5a", { kill: 12, hit: 3 }, { dmg: 0.15 }], [
  [12, "\u0421\u043A\u0430\u043B\u043A\u043E\u0439", "strike", 2.3, 5, 5, "bigPunch", "soup", "#ffc890", "\u0420\u0430\u0441\u043A\u0430\u0442\u0430\u0442\u044C.", { rng: 2.5, arc: 1.5, wind: 0.2, kb: 6, rg: 12 }],
  [15, "\u041C\u0443\u043A\u0430!", "aoe", 0.9, 12, 6, "throwOver", "wind", "#fff8f0", "\u0411\u0435\u043B\u043E\u0435 \u043E\u0431\u043B\u0430\u043A\u043E: \u0432\u0440\u0430\u0433\u0438 \u0441\u043B\u0435\u043F\u043D\u0443\u0442, \u043F\u043E\u0442\u043E\u043C \u0447\u0438\u0445\u0430\u044E\u0442.", { r: 5.5, st: { weak: 5, slow: 3 }, rg: 10 }],
  [19, "\u0421\u0443\u043F \u0434\u043D\u044F", "zone", 0, 18, 10, "stir", "soup", "#ffb070", "\u041A\u043E\u0442\u0451\u043B \u043B\u0435\u0447\u0438\u0442 \u0438 \u0433\u0440\u0435\u0435\u0442 \u0432\u0441\u0435\u0445 \u0440\u044F\u0434\u043E\u043C.", { r: 5, dur: 10, look: "camp", heal: 0.03, buff: { dmg: 0.1 } }],
  [24, "\u041F\u0435\u0440\u0447\u0438\u043D\u043A\u0430", "cone", 3.2, 12, 10, "throwOver", "fire", "#ff6a3a", "\u0412\u044B\u0434\u043E\u0445\u043D\u0443\u0442\u044C. \u0421\u0442\u043E\u044F\u0449\u0438\u0435 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0433\u043E\u0440\u044F\u0442.", { L: 9, arc: 1, st: { burn: 7 }, rc: 30, ra: 1.1 }],
  [30, "\u0411\u0430\u043D\u043A\u0435\u0442", "rain", 1.8, 50, 20, "castUp", "pot", "#ffa060", "\u041F\u0438\u0440\u043E\u0433\u0438, \u0433\u043E\u0440\u0448\u043A\u0438 \u0438 \u043E\u0434\u043D\u0430 \u0440\u044B\u0431\u0430. \u0420\u044B\u0431\u0430 \u2014 \u0441\u0430\u043C\u043E\u0435 \u0441\u0442\u0440\u0430\u0448\u043D\u043E\u0435.", { r: 2.2, R: 7, n: 20, dt: 0.15, D: 14, look: "food", ult: 1, st: { stun: 0.5 } }]
], [["\u0428\u0435\u0444", "\u0415\u0434\u0430 \u2014 \u044D\u0442\u043E \u0441\u0438\u043B\u0430", "support", "\u0424\u0438\u0440\u043C\u0435\u043D\u043D\u043E\u0435 \u0431\u043B\u044E\u0434\u043E", "\u0415\u0434\u0430 \u0438 \u0437\u0435\u043B\u044C\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u0438 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", { potparty: 1 }], ["\u041E\u0441\u0442\u0440\u043E\u0435", "\u0416\u0435\u0447\u044C", "dot", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u0435\u0440\u0446\u0430", "\u0413\u043E\u0440\u044F\u0449\u0438\u0435 \u0432\u0440\u0430\u0433\u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 +25% \u0443\u0440\u043E\u043D\u0430", { dotted: 0.25 }], ["\u041E\u0431\u0436\u043E\u0440\u0430", "\u0415\u0441\u0442\u044C", "sustain", "\u0414\u043E\u0431\u0430\u0432\u043A\u0438!", "\u0423\u0431\u0438\u0439\u0441\u0442\u0432\u0430 \u043B\u0435\u0447\u0430\u0442 \u043D\u0430 7% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", { killheal: 0.07 }]], ["hp", "str"]);
PT("miner", ["\u0416\u0438\u043B\u0430", "#ffb86a", { hit: 4, hurt: 3 }, { dmg: 0.15, def: 0.1 }], [
  [12, "\u041A\u0438\u0440\u043A\u043E\u0439", "strike", 2.6, 5, 5, "ham1", "pick", "#ffd0a0", "\u041F\u043E \u0441\u0430\u043C\u043E\u0439 \u0436\u0438\u043B\u0435.", { rng: 2.7, arc: 1.2, wind: 0.24, st: { bleed: 4 }, rg: 14 }],
  [15, "\u0414\u0438\u043D\u0430\u043C\u0438\u0442", "proj", 2.6, 10, 8, "throwOver", "meteor", "#ff8a4a", "\u0424\u0438\u0442\u0438\u043B\u044C \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439. \u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u044B\u0439.", { r: 0.4, v: 15, L: 14, boom: 3.8, look: "bomb", kb: 10, rg: 10 }],
  [19, "\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u0436\u0430", "buff", 0, 18, 8, "flexUp", "stone", "#d0c0b0", "\u0414\u0435\u0432\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221235%.", { t: 9, buff: { def: 0.35 } }],
  [24, "\u041F\u0440\u043E\u0432\u0430\u043B", "zone", 1.3, 14, 12, "ham2", "hole", "#c8a080", "\u0417\u0435\u043C\u043B\u044F \u0443\u0445\u043E\u0434\u0438\u0442 \u0438\u0437-\u043F\u043E\u0434 \u043D\u043E\u0433. \u0427\u0443\u0436\u0438\u0445.", { r: 5, dur: 5, dt: 0.6, pull: 1, look: "pit", rc: 30, st: { slow: 1.5 } }],
  [30, "\u0421\u0435\u0440\u0434\u0446\u0435 \u0433\u043E\u0440\u044B", "aoe", 5.5, 55, 24, "ham2", "quake", "#ffb050", "\u0413\u043E\u0440\u0430 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043D\u0430 \u0441\u0442\u0443\u043A.", { r: 9, wind: 0.6, kb: 14, big: 1, look: "spikes", ult: 1, ra: 0.8, st: { stun: 2 } }]
], [["\u0417\u0430\u0431\u043E\u0439\u0449\u0438\u043A", "\u0411\u0438\u0442\u044C", "aoe", "\u041E\u0441\u043A\u043E\u043B\u043A\u0438", "\u0423\u0434\u0430\u0440\u044B \u043F\u043E \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442\u0434\u0430\u044E\u0442\u0441\u044F \u0432\u0442\u043E\u0440\u043E\u0439 \u0432\u043E\u043B\u043D\u043E\u0439", { aftershock: 0.35 }], ["\u041A\u0440\u0435\u043F\u044C", "\u0414\u0435\u0440\u0436\u0430\u0442\u044C", "tank", "\u0421\u0432\u043E\u0434", "\u041D\u0438\u0436\u0435 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221220%", { lowdef: 0.2 }], ["\u0421\u0430\u043C\u043E\u0446\u0432\u0435\u0442\u044B", "\u041D\u0430\u0445\u043E\u0434\u0438\u0442\u044C", "luck", "\u0427\u0443\u0442\u044C\u0451 \u043D\u0430 \u0431\u043B\u0435\u0441\u043A", "\u0420\u0443\u0434\u0430 \u0438 \u0442\u0440\u0430\u0432\u044B \u0434\u0430\u044E\u0442 \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435", { gath: 1 }]], ["hp", "str"]);
PT("lucky", ["\u0424\u0430\u0440\u0442", "#8affd8", { crit: 10, hit: 2, kill: 5 }, { luck: 0.3, crit: 0.1 }], [
  [12, "\u041E\u0440\u0451\u043B \u0438\u043B\u0438 \u0440\u0435\u0448\u043A\u0430", "proj", 1.4, 5, 5, "throwOver", "coin", "#b0ffe8", "\u041E\u0440\u0451\u043B \u2014 \u0442\u0440\u043E\u0439\u043D\u043E\u0439 \u0443\u0440\u043E\u043D. \u0420\u0435\u0448\u043A\u0430 \u2014 \u0442\u043E\u0436\u0435 \u043D\u0435\u043F\u043B\u043E\u0445\u043E.", { r: 0.4, v: 26, L: 18, look: "coin", dice: 3, rg: 12 }],
  [15, "\u041A\u0430\u0440\u0442\u0430 \u0438\u0437 \u0440\u0443\u043A\u0430\u0432\u0430", "proj", 0.9, 8, 8, "throwOver", "fan", "#a0f8ff", "\u041F\u044F\u0442\u044C \u043A\u0430\u0440\u0442 \u0432\u0435\u0435\u0440\u043E\u043C. \u0418\u043D\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u0442\u0443\u0437\u044B.", { n: 5, spread: 0.8, r: 0.3, v: 28, L: 15, look: "card", dice: 4, rg: 10 }],
  [19, "\u041F\u043E\u0434\u043A\u043E\u0432\u0430", "buff", 0, 16, 8, "cheer", "star", "#90ffd0", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0434\u0430\u0447\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0432\u0430\u0448\u0430.", { t: 8, buff: { crit: 0.25, spd: 0.1 } }],
  [24, "\u041A\u043E\u043B\u0435\u0441\u043E \u0441\u0443\u0434\u044C\u0431\u044B", "aoe", 2, 12, 12, "castUp", "dice", "#70f0c8", "\u041A\u0440\u0443\u0442\u0438\u0442\u0441\u044F, \u043A\u0440\u0443\u0442\u0438\u0442\u0441\u044F... \u043E\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \u0434\u043E \u0448\u0435\u0441\u0442\u0438\u043A\u0440\u0430\u0442\u043D\u043E\u0433\u043E.", { r: 6, wind: 0.4, dice: 6, look: "wheel", rc: 30, ra: 0.8 }],
  [30, "\u0414\u0436\u0435\u043A\u043F\u043E\u0442", "rain", 1.6, 50, 20, "castUp", "coin", "#c0ffe8", "\u0421\u0435\u043C\u0451\u0440\u043A\u0438 \u043F\u043E \u0432\u0441\u0435\u0439 \u043B\u0438\u043D\u0438\u0438.", { r: 2.4, R: 8, n: 24, dt: 0.12, D: 16, look: "coin", dice: 3, ult: 1 }]
], [["\u0418\u0433\u0440\u043E\u043A", "\u0421\u0442\u0430\u0432\u0438\u0442\u044C", "crit", "\u0412\u0441\u0451 \u043D\u0430 \u043A\u0440\u0430\u0441\u043D\u043E\u0435", "\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0443\u0434\u0430\u0440\u044B \u0441 \u0448\u0430\u043D\u0441\u043E\u043C 25% \u0431\u044C\u044E\u0442 \u0432\u0447\u0435\u0442\u0432\u0435\u0440\u043E", { megacrit: 0.25 }], ["\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u0447\u0438\u043A", "\u041D\u0430\u0445\u043E\u0434\u0438\u0442\u044C", "luck", "\u041A\u043B\u0435\u0432\u0435\u0440", "\u0412\u0441\u044F \u0434\u043E\u0431\u044B\u0447\u0430 \u043D\u0430 \u0442\u0440\u0435\u0442\u044C \u043B\u0443\u0447\u0448\u0435", { luck: 0.33 }], ["\u041B\u044E\u0431\u0438\u043C\u0447\u0438\u043A", "\u0423\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E", "counter", "\u041C\u0438\u043C\u043E!", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0448\u0435\u0441\u0442\u043E\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E \u0432\u0430\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E", { dodgep: 0.16 }]], ["luck", "agi"]);
PT("hermit", ["\u0422\u0438\u0448\u0438\u043D\u0430", "#d0d8e8", { sec: 4, hit: 2, dodge: 10 }, { dmg: 0.22 }], [
  [12, "\u041E\u0434\u043D\u043E \u0441\u043B\u043E\u0432\u043E", "cone", 2.3, 6, 6, "palm", "mute", "#e0e8f8", "\u041F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430 \u0433\u043E\u0434.", { L: 7, arc: 1, kb: 9, st: { mute: 3 }, rg: 10 }],
  [15, "\u0423\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435", "zone", 0, 16, 8, "sitCross", "circle", "#d8e0f0", "\u041A\u0440\u0443\u0433, \u0433\u0434\u0435 \u0432\u0430\u0441 \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u044E\u0442 \u043C\u044B\u0441\u043B\u0438. \u0418 \u0440\u0430\u043D\u044B.", { r: 3, dur: 8, heal: 0.035, buff: { def: 0.25 } }],
  [19, "\u0412\u0437\u0433\u043B\u044F\u0434", "beam", 2.6, 9, 8, "point", "eye", "#c8d0e8", "\u041F\u0440\u043E\u0441\u0442\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C. \u041F\u0440\u043E\u043D\u0437\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043B\u0438\u043D\u0438\u0438.", { L: 14, w: 1, wind: 0.3, st: { slow: 4 }, rg: 10 }],
  [24, "\u041D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u043E\u0435", "strike", 4, 14, 10, "heavyHit", "break", "#e8f0ff", "\u0413\u043E\u0434\u044B \u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044F \u0432 \u043E\u0434\u043D\u043E\u043C \u0443\u0434\u0430\u0440\u0435.", { rng: 3, arc: 1.8, wind: 0.4, big: 1, kb: 12, rc: 35, ra: 2 }],
  [30, "\u0411\u0435\u0437\u0437\u0432\u0443\u0447\u0438\u0435", "aoe", 5, 55, 20, "castUp", "mute", "#ffffff", "\u0417\u0432\u0443\u043A \u0438\u0441\u0447\u0435\u0437\u0430\u0435\u0442. \u041F\u043E\u0442\u043E\u043C \u0438\u0441\u0447\u0435\u0437\u0430\u044E\u0442 \u0432\u0440\u0430\u0433\u0438.", { r: 10, wind: 0.7, ult: 1, big: 1, ra: 0.8, st: { mute: 6, stun: 1.5 } }]
], [["\u0417\u0430\u0442\u0432\u043E\u0440\u043D\u0438\u043A", "\u041E\u0434\u0438\u043D", "solo", "\u041D\u0438\u043A\u043E\u0433\u043E \u0440\u044F\u0434\u043E\u043C", "\u041A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u043D\u0435\u0442 \u0438\u0433\u0440\u043E\u043A\u043E\u0432, \u0443\u0440\u043E\u043D +30%", { solo: 0.3 }], ["\u0421\u043E\u0437\u0435\u0440\u0446\u0430\u043D\u0438\u0435", "\u0416\u0434\u0430\u0442\u044C", "resource", "\u041F\u043E\u043B\u043D\u0430\u044F \u0447\u0430\u0448\u0430", "\u041F\u0440\u0438 \u043F\u043E\u043B\u043D\u043E\u0439 \u0448\u043A\u0430\u043B\u0435 \u043A\u0430\u0436\u0434\u044B\u0439 \u043D\u0430\u0432\u044B\u043A \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043D\u0430 25%", { rspeak: 0.25 }], ["\u0421\u043A\u0430\u043B\u0430", "\u0421\u0442\u043E\u044F\u0442\u044C", "tank", "\u041D\u0435\u0434\u0432\u0438\u0436\u0438\u043C\u044B\u0439", "\u041F\u043E\u043A\u0430 \u0432\u044B \u0441\u0442\u043E\u0438\u0442\u0435 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221220%", { stand: 0.2 }]], ["str", "int"]);
var SUBTREE = {
  swordsman: { n: "\u041C\u0435\u0447\u043D\u0438\u043A", d: "\u041A\u043B\u0438\u043D\u043E\u043A \u0438 \u0437\u0430\u0449\u0438\u0442\u0430", nodes: [...ARCH.weapon, ["\u0427\u0438\u0441\u0442\u0430\u044F \u043B\u0438\u043D\u0438\u044F", 1, { critd: 0.3 }, "\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0443\u0434\u0430\u0440\u044B \u043D\u0430 30% \u0441\u0438\u043B\u044C\u043D\u0435\u0435"]] },
  medic: { n: "\u041B\u0435\u043A\u0430\u0440\u044C", d: "\u0411\u0435\u0440\u0435\u0447\u044C \u0436\u0438\u0432\u044B\u0445", nodes: [...ARCH.support, ["\u0422\u0451\u043F\u043B\u044B\u0439 \u0441\u0432\u0435\u0442", 1, { ahp: 0.08 }, "\u041A\u043E\u043C\u0430\u043D\u0434\u0435 \u0440\u044F\u0434\u043E\u043C +8% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F"]] },
  archer: { n: "\u041B\u0443\u0447\u043D\u0438\u043A", d: "\u0414\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044F", nodes: [...ARCH.range, ["\u0412\u0435\u0442\u0435\u0440 \u0432 \u043F\u043E\u043C\u043E\u0449\u044C", 1, { far: 0.12 }, "\u0418\u0437\u0434\u0430\u043B\u0438 \u0443\u0440\u043E\u043D +12%"]] },
  fighter: { n: "\u0411\u043E\u0435\u0446", d: "\u0421\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C", nodes: [...ARCH.tank, ["\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0435 \u043A\u043E\u0441\u0442\u0438", 1, { hp: 0.15 }, "\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435 +15%"]] },
  rogue: { n: "\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u043A", d: "\u0418\u0441\u043F\u043E\u0434\u0442\u0438\u0448\u043A\u0430", nodes: [...ARCH.execute, ["\u0427\u0438\u0441\u0442\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430", 1, { first: 0.5 }, "\u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E \u0432\u0440\u0430\u0433\u0443 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0441\u0438\u043B\u044C\u043D\u0435\u0435"]] },
  mage: { n: "\u041C\u0430\u0433", d: "\u0413\u043B\u0443\u0431\u0438\u043D\u0430", nodes: [...ARCH.magic, ["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u0430\u043D\u0430\u043B", 1, { cdr: 0.12 }, "\u041E\u0442\u043A\u0430\u0442\u044B \u043D\u0430 12% \u043A\u043E\u0440\u043E\u0447\u0435"]] }
};
var TREE_FROM = 11;
var treeOf = (c) => {
  const P = c.cls && PATHS[c.cls];
  if (!P) return [];
  const T = P.tr.slice();
  if (c.sub && SUBTREE[c.sub]) T.push(SUBTREE[c.sub]);
  return T;
};
var treePts = (c) => c.cls ? Math.max(0, c.lvl - TREE_FROM + 1) + (c.sub ? 2 : 0) : 0;
var treeUsed = (c) => Object.values(c.tr || {}).reduce((a2, b) => a2 + b, 0);
var NEED = [0, 2, 4, 7, 10];
var inBranch = (c, b) => {
  let n = 0;
  for (let i = 0; i < 5; i++) n += (c.tr || {})[b + ":" + i] || 0;
  return n;
};
function canNode(c, b, i) {
  const T = treeOf(c)[b], nd = T && T.nodes[i];
  if (!nd) return 0;
  const r = (c.tr || {})[b + ":" + i] || 0;
  return r < nd[1] && treeUsed(c) < treePts(c) && inBranch(c, b) >= NEED[i];
}
function treeBonus(c) {
  const o = {};
  const T = treeOf(c);
  for (const k in c.tr || {}) {
    const [b, i] = k.split(":"), nd = T[+b] && T[+b].nodes[+i];
    if (!nd) continue;
    for (const e in nd[2]) o[e] = (o[e] || 0) + nd[2][e] * Math.min(nd[1], c.tr[k]);
  }
  return o;
}
var STEP = [[10, "\u0423\u0447\u0435\u043D\u0438\u043A"], [18, "\u041F\u043E\u0434\u043C\u0430\u0441\u0442\u0435\u0440\u044C\u0435"], [26, "\u041C\u0430\u0441\u0442\u0435\u0440"], [34, "\u0412\u0435\u043B\u0438\u043A\u0438\u0439 \u043C\u0430\u0441\u0442\u0435\u0440"], [40, "\u041B\u0435\u0433\u0435\u043D\u0434\u0430"]];
var stepOf = (l) => {
  let n = 0;
  STEP.forEach((s2, i) => {
    if (l >= s2[0]) n = i;
  });
  return n;
};
var TUNE = { street: 2.11, monk: 3.13, duo: 1.89, berserk: 0.69, warden: 3.2, blade: 0.56, crusher: 0.58, hunter: 0.82, elem: 1.33, scribe: 0.55, healer: 1.95, shadow: 1.36, lancer: 0.75, hero: 1.11, dungeon: 3.2, duelist: 1.31, genius: 1, shieldw: 0.59, apostle: 0.73, pacifist: 3.2, merchantc: 1.75, necrop: 0.65, night: 0.87, marathon: 1.6, talker: 3.2, poly: 0.65, gourmet: 1.27, miner: 0.73, lucky: 0.87, hermit: 1.44 };
for (const id in TUNE) for (const q of PATHS[id].sk) SKILLS[q].mul = +(SKILLS[q].mul * TUNE[id]).toFixed(2);

// src/net/school.js
var COMBO_OK = ["f_hammer", "f_stun", "f_scorp", "f_tail", "f_knee"];
var comboSlots = (l) => l < 5 ? 0 : l < 12 ? 2 : l < 20 ? 3 : l < 30 ? 4 : l < 40 ? 5 : 6;
var NEED2 = { b: 10, m: 16, w: 20, e: 30 };
var WAYS = {
  lone: ["\u041F\u0443\u0442\u044C \u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0438", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440 \u0437\u0430\u0434\u0435\u0432\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u0432\u043E\u043A\u0440\u0443\u0433: 35% \u0443\u0440\u043E\u043D\u0430", "#ffb060", "ringx", {}],
  storm: ["\u041F\u0443\u0442\u044C \u0441\u0442\u0438\u0445\u0438\u0439", "\u0421\u0438\u043B\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0441\u0442\u0438\u0445\u0438\u0438 \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435", "#7fd8ff", "star4", {}],
  guile: ["\u041F\u0443\u0442\u044C \u043A\u043E\u0432\u0430\u0440\u0441\u0442\u0432\u0430", "\u0427\u0430\u0449\u0435 \u0438 \u0431\u043E\u043B\u044C\u043D\u0435\u0435 \u043A\u0440\u0438\u0442\u044B, \u0443\u0434\u0430\u0440\u044B \u043F\u0443\u0441\u043A\u0430\u044E\u0442 \u043A\u0440\u043E\u0432\u044C", "#ff7a9a", "dropb", { crit: 0.1, critd: 0.3 }],
  shield: ["\u041F\u0443\u0442\u044C \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u0430", "\u0412\u044B \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u0443\u0434\u0430\u0440 \u043A\u0440\u0435\u043F\u0447\u0435, \u0431\u043B\u043E\u043A \u0433\u0430\u0441\u0438\u0442 \u043F\u043E\u0447\u0442\u0438 \u0432\u0441\u0451", "#ffe08a", "shield2", { def: 0.14, hp: 0.1 }],
  soul: ["\u041F\u0443\u0442\u044C \u0434\u0443\u0445\u0430", "\u041F\u0440\u0438\u0451\u043C\u044B \u0434\u043E\u0441\u0442\u0430\u044E\u0442 \u0434\u0430\u043B\u044C\u0448\u0435 \u0438 \u0433\u043E\u0442\u043E\u0432\u044B \u0440\u0430\u043D\u044C\u0448\u0435", "#b8a0ff", "chi", { area: 0.25, cdr: 0.14 }]
};
var BEASTS = {
  mongoose: ["\u041C\u0430\u043D\u0433\u0443\u0441\u0442", "6 \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0443\u0434\u0430\u0440\u043E\u0432 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E \u0432\u0430\u0441", "#e8b070", "aDash", 6],
  monkey: ["\u041E\u0431\u0435\u0437\u044C\u044F\u043D\u0430", "8 \u0441\u0435\u043A\u0443\u043D\u0434 \u0440\u044F\u0434\u043E\u043C \u0431\u044C\u0451\u0442 \u0434\u0432\u043E\u0439\u043D\u0438\u043A: +35% \u0443\u0440\u043E\u043D\u0430", "#ffd890", "clone", 8],
  bear: ["\u041C\u0435\u0434\u0432\u0435\u0434\u044C", "8 \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u043C\u0435\u043D\u044C\u0448\u0435 \u043D\u0430 40%", "#c89a6a", "paw2", 8],
  dragon: ["\u0414\u0440\u0430\u043A\u043E\u043D", "8 \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0434\u0430\u0440\u044B \u043F\u043E\u0434\u0436\u0438\u0433\u0430\u044E\u0442", "#ff7a3a", "dragon", 8],
  tiger: ["\u0422\u0438\u0433\u0440", "\u041F\u0435\u0440\u0432\u044B\u0435 3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0431\u043E\u044F \u0443\u0440\u043E\u043D \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435", "#ffb03a", "aClaw", 3],
  snake: ["\u0417\u043C\u0435\u044F", "8 \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0434\u0430\u0440\u044B \u043E\u0442\u0440\u0430\u0432\u043B\u044F\u044E\u0442", "#8ae05a", "cobra", 8],
  owl: ["\u0421\u043E\u0432\u0430", "10 \u0441\u0435\u043A\u0443\u043D\u0434 \u0432\u0434\u0432\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0441\u0438\u043B\u044B", "#a8c8ff", "hawkg", 10]
};
var ELEMS = {
  air: ["\u0412\u043E\u0437\u0434\u0443\u0445", "\u0411\u044C\u0451\u0442\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0443\u0434\u0430\u0440\u044B \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u044E\u0442", "#c8f0ff", "wind", { aspd: 0.1 }],
  fire: ["\u041E\u0433\u043E\u043D\u044C", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043F\u044F\u0442\u044B\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442", "#ff8a3a", "fire", {}],
  bolt: ["\u0413\u0440\u043E\u0437\u0430", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0448\u0435\u0441\u0442\u043E\u0439 \u0443\u0434\u0430\u0440 \u0431\u044C\u0451\u0442 \u043C\u043E\u043B\u043D\u0438\u0435\u0439 \u043F\u043E \u0441\u043E\u0441\u0435\u0434\u044F\u043C", "#b0c8ff", "bolt", {}],
  water: ["\u0412\u043E\u0434\u0430", "\u0423\u0434\u0430\u0440\u044B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442 \u0432\u0430\u043C \u0447\u0430\u0441\u0442\u044C \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", "#5ac8ff", "sea", { leech: 0.03 }],
  earth: ["\u0417\u0435\u043C\u043B\u044F", "\u0412\u044B \u043A\u0440\u0435\u043F\u0447\u0435, \u0430 \u0443\u0434\u0430\u0440\u044B \u0441\u0431\u0438\u0432\u0430\u044E\u0442 \u0441\u0442\u043E\u0439\u043A\u0443", "#d8a860", "rock3", { def: 0.08, stun: 0.12 }]
};
var MANTRAS = {
  rest: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F", "\u0422\u0440\u0435\u0442\u044C \u043C\u0430\u043D\u044B \u0438 \u0431\u044B\u0441\u0442\u0440\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435", "#8ad8ff", "drain"],
  curse: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u044F", "\u0412\u0440\u0430\u0433\u0438 \u0440\u044F\u0434\u043E\u043C \u0431\u044C\u044E\u0442 \u0441\u043B\u0430\u0431\u0435\u0435", "#c08aff", "curse"],
  heal: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u0438\u0441\u0446\u0435\u043B\u0435\u043D\u0438\u044F", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 30% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F", "#8affb0", "heal"],
  pay: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u0432\u043E\u0437\u0434\u0430\u044F\u043D\u0438\u044F", "\u0422\u0440\u0435\u0442\u044C \u0443\u0440\u043E\u043D\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043E\u0431\u0438\u0434\u0447\u0438\u043A\u0443", "#ff9a7a", "balance"],
  haste: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +30%", "#fff0a0", "run"],
  sway: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u0443\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F", "\u0422\u0440\u0435\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E", "#c8f0d0", "wing"],
  doom: ["\u041C\u0430\u043D\u0442\u0440\u0430 \u043E\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F", "\u0423\u0440\u043E\u043D +30%", "#ffd060", "eye"]
};
var L = { w: WAYS, b: BEASTS, e: ELEMS, m: MANTRAS };
var pickOk = (c, k, v) => !!(L[k] && L[k][v] && c.lvl >= NEED2[k]);
var fsOf = (c) => {
  const f = c.fs || {}, o = {};
  for (const k in L) if (f[k] && pickOk(c, k, f[k])) o[k] = f[k];
  return o;
};
function schoolBonus(c) {
  const f = fsOf(c), o = {}, add2 = (q) => {
    for (const k in q) o[k] = (o[k] || 0) + q[k];
  };
  if (f.w) add2(WAYS[f.w][4]);
  if (f.e) {
    add2(ELEMS[f.e][4]);
    if (f.w === "storm") add2(ELEMS[f.e][4]);
  }
  return o;
}
var comboOf = (c) => {
  const n = comboSlots(c.lvl), q = ((c.fs || {}).c || []).filter((id) => COMBO_OK.includes(id) && SKILLS[id].lv <= c.lvl).slice(0, n);
  return q.length > 1 ? q : COMBO_OK.filter((id) => SKILLS[id].lv <= c.lvl).slice(0, Math.max(2, Math.min(n, 3)));
};
var OLD = { f_heavy: "f_hammer", f_storm: "f_combo", f_whirl: "f_tail", f_wall: "f_spirit", f_hado: "f_spirit" };
function migrateFist(c) {
  let ch = 0;
  for (const o in OLD) if (c.sk && c.sk[o]) {
    const n = OLD[o];
    if (!c.sk[n]) c.sk[n] = { r: c.sk[o].r, v: 0 };
    else c.sp += c.sk[o].r - 1;
    delete c.sk[o];
    ch = 1;
  }
  const B2 = c.prefs && c.prefs.bar;
  if (B2) {
    for (const w in B2) if (Array.isArray(B2[w])) B2[w] = B2[w].map((id, i, A3) => {
      const n = OLD[id];
      if (!n) return id;
      ch = 1;
      return A3.includes(n) ? null : n;
    });
  }
  return ch;
}

// src/net/data4.js
var MSMAX = 20;
var msNeed = (l) => Math.round(26 * (l + 1) ** 1.45);
var MSB = [[4, { aspd: 0.03 }, "\u0443\u0434\u0430\u0440\u044B \u043D\u0430 3% \u0431\u044B\u0441\u0442\u0440\u0435\u0435"], [8, { crit: 0.03 }, "\u043A\u0440\u0438\u0442\u044B \u043D\u0430 3% \u0447\u0430\u0449\u0435"], [12, { aspd: 0.04 }, "\u0443\u0434\u0430\u0440\u044B \u0435\u0449\u0451 \u043D\u0430 4% \u0431\u044B\u0441\u0442\u0440\u0435\u0435"], [16, { critd: 0.15 }, "\u043A\u0440\u0438\u0442\u044B \u043D\u0430 15% \u0441\u0438\u043B\u044C\u043D\u0435\u0435"], [20, { fin: 0.25 }, "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0435\u0440\u0438\u0438 \u043D\u0430 25% \u0441\u0438\u043B\u044C\u043D\u0435\u0435"]];
function msBonus(l) {
  const o = { dmg: l * 0.012, mag: l * 0.012 };
  for (const [n, b] of MSB) if (l >= n) for (const k in b) o[k] = (o[k] || 0) + b[k];
  return o;
}
var TPMAX = 10;
var tpNeed = (l) => [14, 26, 44, 70, 105, 150, 210, 290, 390, 520][l] || 1e9;
var TEMPER = {
  skin: { n: "\u041A\u043E\u0436\u0430", d: "\u0420\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0445 \u0443\u0434\u0430\u0440\u043E\u0432", b: { def: 8e-3 }, t: "\u22120,8% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0430\u043C", ic: "shield" },
  foot: { n: "\u0428\u0430\u0433", d: "\u0420\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0445 \u0434\u043E\u0440\u043E\u0433", b: { spd: 5e-3, stam: 2 }, t: "+0,5% \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0438 +2 \u0432\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u043E\u0441\u0442\u0438", ic: "run" },
  eye: { n: "\u0413\u043B\u0430\u0437", d: "\u0420\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u0443\u0434\u0430\u0447\u043D\u044B\u0445 \u043F\u0435\u0440\u0435\u043A\u0430\u0442\u043E\u0432", b: { dodgep: 4e-3, counter: 0.02 }, t: "+0,4% \u043A \u043F\u0440\u043E\u043C\u0430\u0445\u0443 \u0432\u0440\u0430\u0433\u0430, +2% \u043A \u043E\u0442\u0432\u0435\u0442\u043D\u043E\u043C\u0443 \u0443\u0434\u0430\u0440\u0443", ic: "eye" },
  vein: { n: "\u0416\u0438\u043B\u0430", d: "\u0420\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u043F\u043E\u0442\u0440\u0430\u0447\u0435\u043D\u043D\u043E\u0439 \u043C\u0430\u043D\u044B", b: { mp: 0.02, healin: 0.01 }, t: "+2% \u043C\u0430\u043D\u044B, +1% \u043A \u043B\u0435\u0447\u0435\u043D\u0438\u044E \u043F\u043E \u0432\u0430\u043C", ic: "chi" },
  hand: { n: "\u0420\u0443\u043A\u0430", d: "\u0420\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u0442\u0440\u0430\u0432 \u0438 \u0440\u0443\u0434\u044B", b: { gath: 0.04, luck: 5e-3 }, t: "+4% \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435", ic: "pick" },
  will: { n: "\u0412\u043E\u043B\u044F", d: "\u0420\u0430\u0441\u0442\u0451\u0442 \u043E\u0442 \u0431\u043E\u044F \u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u043C \u0438\u0437\u0434\u044B\u0445\u0430\u043D\u0438\u0438", b: { lowdef: 0.015, revive: 0 }, t: "\u22121,5% \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0432\u0430\u043C, \u043A\u043E\u0433\u0434\u0430 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u043C\u0435\u043D\u044C\u0448\u0435 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B", ic: "rage" }
};
function tpBonus(c) {
  const o = {};
  for (const k in c.tp || {}) {
    const T = TEMPER[k], l = c.tp[k].l;
    if (T) for (const q in T.b) o[q] = (o[q] || 0) + T.b[q] * l;
  }
  return o;
}
var SRANK = ["E", "D", "C", "B", "A", "S"];
var sealNeed = (r) => [120, 360, 900, 2200, 5e3][r] || 1e9;
var SEALS = {
  ash: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u043F\u0435\u043F\u043B\u0430", c: "#ff7a4a", h: "\u0422\u0435\u043C, \u043A\u0442\u043E \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u043B\u0441\u044F \u0447\u0430\u0449\u0435, \u0447\u0435\u043C \u043F\u0430\u0434\u0430\u043B.", b: { rage: 0.12 }, t: "\u0443\u0440\u043E\u043D \u0440\u0430\u0441\u0442\u0451\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0440\u0430\u043D\u0430\u043C\u0438", f: (s2) => s2.deaths >= 20 },
  moon: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u043B\u0443\u043D\u044B", c: "#a8b8ff", h: "\u041D\u043E\u0447\u044C \u0437\u0430\u043C\u0435\u0447\u0430\u0435\u0442 \u0442\u0435\u0445, \u043A\u0442\u043E \u043D\u0435 \u0441\u043F\u0438\u0442.", b: { nightb: 0.08, spd: 0.02 }, t: "\u043D\u043E\u0447\u044C\u044E \u0443\u0440\u043E\u043D \u0432\u044B\u0448\u0435", f: (s2) => s2.night >= 200 },
  still: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u0442\u0438\u0448\u0438\u043D\u044B", c: "#c8e8e0", h: "\u0418\u043D\u043E\u0433\u0434\u0430 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043D\u0438\u043A\u0443\u0434\u0430 \u043D\u0435 \u0438\u0434\u0442\u0438.", b: { stand: 0.06, fregen: 3e-3 }, t: "\u043D\u0435\u043F\u043E\u0434\u0432\u0438\u0436\u043D\u043E\u043C\u0443 \u043B\u0435\u0433\u0447\u0435 \u0436\u0438\u0442\u044C", f: (s2) => s2.stand >= 180 },
  beast: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u0441\u043B\u0435\u0434\u0430", c: "#a8d070", h: "\u0417\u043D\u0430\u0442\u044C \u0432 \u043B\u0438\u0446\u043E \u0432\u0441\u0435\u0445, \u043A\u043E\u0433\u043E \u0431\u043E\u044F\u0442\u0441\u044F \u0434\u0440\u0443\u0433\u0438\u0435.", b: { bossd: 0.06 }, t: "\u0431\u043E\u0441\u0441\u0430\u043C \u0431\u043E\u043B\u044C\u043D\u0435\u0435", f: (s2) => s2.kinds >= 18 },
  bare: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u0445 \u0440\u0443\u043A", c: "#ffd0a0", h: "\u0416\u0435\u043B\u0435\u0437\u043E \u2014 \u0434\u043B\u044F \u0442\u0435\u0445, \u043A\u043E\u043C\u0443 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0440\u0443\u043A.", b: { aspd: 0.05, crit: 0.02 }, t: "\u0443\u0434\u0430\u0440\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0438 \u0442\u043E\u0447\u043D\u0435\u0435", f: (s2) => s2.fist >= 6e4 },
  coin: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u0432\u0435\u0441\u043E\u0432", c: "#ffe070", h: "\u0420\u044B\u043D\u043E\u043A \u0442\u043E\u0436\u0435 \u043F\u043E\u043B\u0435 \u0431\u043E\u044F.", b: { luck: 0.08, price: 0.03 }, t: "\u0443\u0434\u0430\u0447\u0430 \u0438 \u0446\u0435\u043D\u044B \u043D\u0430 \u0432\u0430\u0448\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435", f: (s2) => s2.trade >= 30 },
  deep: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u0441\u0442\u0443\u043F\u0435\u043D\u0435\u0439", c: "#8ad0ff", h: "\u0412\u044B\u0448\u0435 \u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u0438 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u043F\u0440\u044F\u043C\u044B\u0435.", b: { hp: 0.05, cdr: 0.02 }, t: "\u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0431\u043E\u043B\u044C\u0448\u0435, \u043E\u0442\u043A\u0430\u0442\u044B \u043A\u043E\u0440\u043E\u0447\u0435", f: (s2) => s2.floor >= 15 },
  mirror: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u0437\u0435\u0440\u043A\u0430\u043B\u0430", c: "#e0a8ff", h: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u044C \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u0443\u043C\u0430\u0435\u0442 \u0442\u0430\u043A \u0436\u0435.", b: { counter: 0.15, dodgep: 0.015 }, t: "\u043E\u0442\u0432\u0435\u0442\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u0441\u0438\u043B\u044C\u043D\u0435\u0435", f: (s2) => s2.pvpw >= 7 },
  feast: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u043F\u0438\u0440\u0430", c: "#ffb0c0", h: "\u0421\u044A\u0435\u0441\u0442\u044C \u0432\u0441\u0451 \u0438 \u043F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0434\u043E\u0431\u0430\u0432\u043A\u0438.", b: { healin: 0.08, hp: 0.02 }, t: "\u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u0432\u0430\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435", f: (s2) => s2.pots >= 60 },
  crown: { n: "\u041F\u0435\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u043E\u0433\u043E", c: "#ffffff", h: "\u0411\u044B\u0442\u044C \u0442\u0430\u043C, \u0433\u0434\u0435 \u0435\u0449\u0451 \u043D\u0438\u043A\u043E\u0433\u043E \u043D\u0435 \u0431\u044B\u043B\u043E.", b: { xp: 0.05, dmg: 0.02 }, t: "\u043E\u043F\u044B\u0442 \u0438 \u0443\u0440\u043E\u043D", f: (s2) => s2.firsts >= 3 }
};
var sealK = (r) => 1 + r * 0.4;
var PATRONS = {
  afo: { n: "\u0410\u0444\u043E\u043D\u0435\u0441\u0430", t: "\u0442\u0430, \u0447\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0438\u0442\u0438 \u0436\u0438\u0437\u043D\u0438", c: "#ffe0a0", b: { heal: 0.02, hp: 0.015, xp: 0.01 }, bt: "\u043B\u0435\u0447\u0435\u043D\u0438\u0435 +2%, \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u0435 +1,5%, \u043E\u043F\u044B\u0442 +1%", like: ["h_mint", "h_moon", "food_soup"], call: "\u0412\u0442\u043E\u0440\u043E\u0435 \u0443\u0442\u0440\u043E", cd: "\u041B\u0435\u0447\u0438\u0442 \u0432\u0430\u0441 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u0430\u0432\u0448\u0438\u0445 \u0440\u044F\u0434\u043E\u043C" },
  char: { n: "\u0427\u0430\u0440\u043D\u044D\u043B\u044C", t: "\u0442\u043E\u0442, \u043A\u0442\u043E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u0432\u0435\u0440\u0438 \u043C\u0451\u0440\u0442\u0432\u044B\u043C", c: "#b890ff", b: { dmg: 0.012, mag: 0.012, leech: 6e-3 }, bt: "\u0443\u0440\u043E\u043D +1,2%, \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u043D\u0438\u0435 \u0436\u0438\u0437\u043D\u0438 +0,6%", like: ["m_ash", "m_curse", "h_blood"], call: "\u0414\u043E\u043B\u0433", cd: "\u041F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0440\u043E\u043D +40%, \u0430 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0432 \u0436\u0438\u0432\u044B\u0445" },
  forge: { n: "\u041C\u0430\u0441\u0442\u0435\u0440 \u0431\u0435\u0437 \u043B\u0438\u0446\u0430", t: "\u0431\u043E\u0433 \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B", c: "#ffb070", b: { def: 8e-3, coin: 0.02, gath: 0.03 }, bt: "\u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u22120,8%, \u043C\u043E\u043D\u0435\u0442\u044B +2%, \u0434\u0432\u043E\u0439\u043D\u043E\u0439 \u0441\u0431\u043E\u0440 +3%", like: ["o_iron", "o_silver", "o_rune"], call: "\u041D\u0430\u043A\u043E\u0432\u0430\u043B\u044C\u043D\u044F", cd: "\u0429\u0438\u0442 \u043D\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435" },
  road: { n: "\u0421\u0442\u0440\u0430\u043D\u043D\u0438\u0446\u0430", t: "\u0435\u0451 \u0432\u0438\u0434\u0435\u043B\u0438 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0434\u043E\u0440\u043E\u0433\u0435, \u0438 \u043D\u0438 \u0440\u0430\u0437\u0443 \u2014 \u0434\u043E\u043C\u0430", c: "#8ae0d0", b: { spd: 8e-3, luck: 0.015, dodgep: 3e-3 }, bt: "\u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C +0,8%, \u0443\u0434\u0430\u0447\u0430 +1,5%, \u043F\u0440\u043E\u043C\u0430\u0445\u0438 \u0432\u0440\u0430\u0433\u043E\u0432 +0,3%", like: ["m_wing", "m_fur", "food_carrot"], call: "\u041F\u043E\u043F\u0443\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440", cd: "\u041E\u0442\u043A\u0430\u0442\u044B \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C +30% \u043D\u0430 \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434" }
};
var favNeed = (r) => [40, 140, 360, 800, 1600][r] || 1e9;
var favRank = (v) => {
  let r = 0;
  while (r < 5 && v >= favNeed(r)) r++;
  return r;
};
var offerVal = (P, i) => {
  const it = ITEMS[i];
  if (!it || it.slot && it.uniq) return 0;
  const b = Math.max(1, Math.round((it.c || (it.s || 0) * 0.4 || 2) / 9));
  return Math.min(60, PATRONS[P].like.includes(i) ? b * 3 + 2 : b);
};
var use2 = (id, n, c, d, bf, t, o = {}) => {
  ITEMS[id] = Object.assign({ n, c, d, use: { bf, t }, r: 1, stack: 1, dish: 1 }, o);
};
use2("d_slop", "\u0411\u0443\u0440\u0434\u0430", 2, "\u0421\u044A\u0435\u0434\u043E\u0431\u043D\u043E. \u041D\u0430\u0432\u0435\u0440\u043D\u043E\u0435.", { regen: 3e-3 }, 120, { r: 0 });
use2("d_stew", "\u0420\u0430\u0433\u0443 \u0441\u043B\u0435\u0434\u043E\u043F\u044B\u0442\u0430", 30, "\u0421\u044B\u0442\u043D\u043E, \u043F\u0430\u0445\u043D\u0435\u0442 \u043A\u043E\u0441\u0442\u0440\u043E\u043C. \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +8%, \u0443\u0440\u043E\u043D +4%.", { spd: 0.08, dmg: 0.04 }, 900);
use2("d_broth", "\u0411\u0443\u043B\u044C\u043E\u043D \u0438\u0437 \u043C\u0430\u043D\u0434\u0440\u0430\u0433\u043E\u0440\u044B", 26, "\u041C\u043E\u043B\u0447\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0433\u043E \u0435\u0434\u044F\u0442. \u041B\u0435\u0447\u0438\u0442 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u0434\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442.", { regen: 6e-3 }, 600);
use2("d_jelly", "\u0414\u0440\u043E\u0436\u0430\u0449\u0435\u0435 \u0436\u0435\u043B\u0435", 24, "\u0421\u043B\u0438\u0437\u044C, \u043D\u043E \u0432 \u0445\u043E\u0440\u043E\u0448\u0435\u043C \u0441\u043C\u044B\u0441\u043B\u0435. \u0423\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u22128%.", { def: 0.08 }, 900);
use2("d_pie", "\u041F\u0438\u0440\u043E\u0433 \u043A\u0443\u0437\u043D\u0435\u0446\u0430", 34, "\u041A\u043E\u0440\u043A\u0430 \u0437\u0432\u0435\u043D\u0438\u0442. \u0423\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u22126%, \u0443\u0440\u043E\u043D +5%.", { def: 0.06, dmg: 0.05 }, 900);
use2("d_tea", "\u041B\u0443\u043D\u043D\u044B\u0439 \u0447\u0430\u0439", 48, "\u041E\u0442\u043A\u0430\u0442\u044B \u043A\u043E\u0440\u043E\u0447\u0435 \u043D\u0430 10%.", { cdr: 0.1 }, 900, { r: 2 });
use2("d_red", "\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0441\u043E\u0443\u0441", 60, "\u041A\u0440\u043E\u0432\u043E\u0446\u0432\u0435\u0442 \u0438 \u043A\u043B\u044B\u043A. \u041A\u0440\u0438\u0442 +8%.", { crit: 0.08 }, 900, { r: 2 });
use2("d_web", "\u0425\u0440\u0443\u0441\u0442\u044F\u0449\u0438\u0439 \u0448\u0451\u043B\u043A", 52, "\u0412\u043E\u0441\u0435\u043C\u044C \u043D\u043E\u0436\u0435\u043A \u0441\u043E\u0436\u0430\u043B\u0435\u044E\u0442. \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +12%.", { spd: 0.12 }, 900, { r: 2 });
use2("d_smoke", "\u041A\u043E\u043F\u0447\u0451\u043D\u043E\u0435 \u043A\u0440\u044B\u043B\u043E", 28, "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +6%, \u043A\u0440\u0438\u0442 +4%.", { spd: 0.06, crit: 0.04 }, 900);
use2("d_shade", "\u0422\u0435\u043D\u044C \u043D\u0430 \u0442\u043E\u0441\u0442\u0435", 90, "\u0418\u0441\u0447\u0435\u0437\u0430\u0435\u0442 \u0440\u0430\u043D\u044C\u0448\u0435, \u0447\u0435\u043C \u0435\u0451 \u0441\u044A\u0435\u0448\u044C. \u0423\u0440\u043E\u043D +12%.", { dmg: 0.12 }, 900, { r: 2 });
use2("d_ember", "\u0416\u0430\u0440\u043A\u043E\u0435 \u043D\u0430 \u0443\u0433\u043B\u0435 \u0434\u0435\u043C\u043E\u043D\u0430", 190, "\u0423\u0433\u043B\u0438 \u043D\u0435 \u0433\u0430\u0441\u043D\u0443\u0442, \u0433\u043E\u0441\u0442\u0438 \u043D\u0435 \u0443\u0445\u043E\u0434\u044F\u0442. \u0423\u0440\u043E\u043D +15%, \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u043D\u0438\u0435 \u0436\u0438\u0437\u043D\u0438 +5%.", { dmg: 0.15, leech: 0.05 }, 1200, { r: 3 });
use2("d_fate", "\u0421\u0443\u043F \u0441\u0443\u0434\u044C\u0431\u044B", 260, "\u041E\u0434\u043D\u0430 \u043D\u0438\u0442\u044C, \u0441\u0435\u043C\u044C \u0432\u043A\u0443\u0441\u043E\u0432. \u0412\u0441\u0451 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443.", { dmg: 0.08, def: 0.08, spd: 0.08, crit: 0.05, cdr: 0.05 }, 1200, { r: 3 });
use2("d_salad", "\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0441\u0430\u043B\u0430\u0442", 14, "\u041A\u0440\u043E\u043B\u0438\u043A\u0438 \u043E\u0434\u043E\u0431\u0440\u044F\u044E\u0442. \u041B\u0435\u0447\u0438\u0442 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443.", { regen: 4e-3 }, 600);
use2("d_bark", "\u0427\u0438\u043F\u0441\u044B \u0438\u0437 \u0436\u0438\u0432\u043E\u0439 \u043A\u043E\u0440\u044B", 46, "\u0425\u0440\u0443\u0441\u0442\u044F\u0442 \u0438 \u0432\u043E\u0440\u0447\u0430\u0442. \u0423\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u221212%.", { def: 0.12 }, 900, { r: 2 });
var DISHES = [["d_stew", ["m_fur", "m_root", "h_grass"]], ["d_broth", ["m_root", "h_mint", "h_mint"]], ["d_jelly", ["m_goo", "m_goo", "m_carrot"]], ["d_pie", ["m_carrot", "m_stone", "h_grass"]], ["d_tea", ["h_moon", "h_moon", "h_mint"]], ["d_red", ["h_blood", "m_fang", "m_root"]], ["d_web", ["m_silk", "m_wing", "h_mint"]], ["d_smoke", ["m_wing", "m_bark", "h_grass"]], ["d_shade", ["m_shadow", "m_ash", "h_moon"]], ["d_ember", ["m_ember", "m_horn", "h_blood"]], ["d_fate", ["m_fate", "h_moon", "h_blood"]], ["d_salad", ["h_grass", "h_mint", "m_carrot"]], ["d_bark", ["m_bark", "m_bark", "m_stone"]]];
var dishOf = (L2) => {
  const k = L2.slice().sort().join();
  const d = DISHES.find((q) => q[1].slice().sort().join() === k);
  return d ? d[0] : null;
};
var cookable = (i) => {
  const t = ITEMS[i];
  return !!t && (t.herb || t.mat && !t.ore || i === "m_stone") && !t.slot;
};
var RIFTS = [["\u041A\u0440\u043E\u043B\u0438\u0447\u044C\u0435 \u043F\u043E\u043B\u0435", 0, -112, 6], ["\u0421\u0442\u0430\u0440\u0430\u044F \u0440\u043E\u0449\u0430", -112, -150, 9], ["\u0422\u043E\u043F\u0438", 24, -196, 11], ["\u0412\u043E\u043B\u0447\u044C\u044F \u0434\u043E\u0440\u043E\u0433\u0430", -34, -226, 14], ["\u041B\u0430\u0433\u0435\u0440\u044C \u0433\u043E\u0431\u043B\u0438\u043D\u043E\u0432", -70, -268, 16], ["\u041F\u043E\u043B\u0435 \u0431\u0438\u0442\u0432\u044B", 0, -290, 20], ["\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u0447\u0438\u0439 \u0442\u0440\u0430\u043A\u0442", 98, -184, 19], ["\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0439 \u043B\u0435\u0441", 100, -286, 26]];
var RIFT_T = 480;
var RIFT_CD = 1500;
var RWAVE = [6, 7, 8];
var OUTS = [["\u041C\u0435\u043B\u044C\u043D\u0438\u0447\u043D\u044B\u0439 \u0445\u043E\u043B\u043C", -44, -74, "xp"], ["\u0420\u0443\u0434\u043D\u0430\u044F \u0432\u044B\u0448\u043A\u0430", 86, -84, "coin"], ["\u0422\u043E\u043F\u043A\u0438\u0439 \u0431\u0440\u043E\u0434", 8, -214, "loot"], ["\u0421\u0442\u0430\u0440\u044B\u0439 \u0434\u043E\u0437\u043E\u0440", 62, -262, "xp"]];
var OUTB = { xp: ["\u043E\u043F\u044B\u0442 +6%", { xp: 0.06 }], coin: ["\u043C\u043E\u043D\u0435\u0442\u044B +12%", { coin: 0.12 }], loot: ["\u0434\u043E\u0431\u044B\u0447\u0430 +8%", { luck: 0.08 }] };
var OUTR = 6.5;
var OUTT = 40;
var FREE_LV = 12;
var FREEB = { xp: 0.2, luck: 0.2 };
var AFF = { fury: { n: "\u044F\u0440\u043E\u0441\u0442\u044C", c: "#ff6a3a", d: "\u0431\u044C\u0451\u0442 \u0447\u0430\u0449\u0435 \u0438 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0431\u0435\u0433\u0430\u0435\u0442" }, armor: { n: "\u043F\u0430\u043D\u0446\u0438\u0440\u044C", c: "#b8c8e0", d: "\u0443\u0440\u043E\u043D \u043D\u0438\u0436\u0435 \u043D\u0430 40%, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0441\u043B\u043E\u043C\u0430\u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0430" }, vamp: { n: "\u0436\u0430\u0436\u0434\u0430", c: "#e0305a", d: "\u043B\u0435\u0447\u0438\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u044B\u043C \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435\u043C \u043F\u043E \u0432\u0430\u043C" }, boom: { n: "\u0432\u0437\u0440\u044B\u0432", c: "#ffb03a", d: "\u043F\u043E\u0441\u043B\u0435 \u0441\u043C\u0435\u0440\u0442\u0438 \u0432\u0437\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F, \u043E\u0442\u043E\u0439\u0434\u0438\u0442\u0435" }, split: { n: "\u0440\u0430\u0441\u043A\u043E\u043B", c: "#a86aff", d: "\u043F\u043E\u0441\u043B\u0435 \u0441\u043C\u0435\u0440\u0442\u0438 \u0440\u0430\u0441\u043F\u0430\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0434\u0432\u043E\u0438\u0445" }, haunt: { n: "\u043E\u0445\u043E\u0442\u043D\u0438\u043A", c: "#6affc8", d: "\u043F\u0440\u044B\u0433\u0430\u0435\u0442 \u043A \u0432\u0430\u043C, \u0435\u0441\u043B\u0438 \u043E\u0442\u0431\u0435\u0436\u0430\u0442\u044C" } };

// src/net/calc.js
var eqItem = (e) => e && ITEMS[e.i];
function calc(c) {
  const b = { dmg: 0, mag: 0, def: 0, hp: 0, mp: 0, crit: 0, spd: 0, heal: 0, leech: 0, stam: 0, xp: 0, coin: 0, cdr: 0, luck: 0, stun: 0, thorn: 0, healin: 0, price: 0, party: 0, duo: 0, rage: 0, nightb: 0, dayb: 0, inst: 0, pvp: 0, counter: 0, pbuff: 0, potk: 0, gath: 0, revive: 0 };
  let armor = 0;
  const st = {};
  for (const k of STATS) st[k] = c.stats[k] || 0;
  const add2 = (o) => {
    for (const k in o || {}) {
      if (STATS.includes(k) && Math.abs(o[k]) >= 1) st[k] += o[k];
      else if (k === "def" && Math.abs(o[k]) >= 1) armor += o[k];
      else b[k] = (b[k] || 0) + o[k];
    }
  };
  for (const s2 in c.eq) {
    const it = eqItem(c.eq[s2]);
    if (!it || it.cos) continue;
    const o = Object.assign({}, it.st);
    if (o.def >= 1) o.def *= upK(c.eq[s2].u || 0);
    add2(o);
  }
  const K3 = c.cls && CLASSES[c.cls], U2 = c.sub && SUBS[c.sub];
  if (K3) {
    add2(K3.b);
    add2(K3.minus);
  }
  if (U2) {
    add2(U2.b);
    add2(U2.minus);
  }
  const we = c.eq.weapon, wi = eqItem(we), w = wi ? wi.w : "fist";
  let W2 = WT[w];
  const P = c.cls && PATHS[c.cls];
  if (P) {
    add2(treeBonus(c));
    const n = stepOf(c.lvl) + 1;
    st[P.main[0]] += n * 4;
    st[P.main[1]] += n * 2;
  }
  add2(msBonus(c.ms && c.ms[w] ? c.ms[w].l : 0));
  add2(tpBonus(c));
  if (c.seal && SEALS[c.seal.id]) {
    const k = sealK(c.seal.r), o = {};
    for (const q in SEALS[c.seal.id].b) o[q] = SEALS[c.seal.id].b[q] * k;
    add2(o);
  }
  if (c.pat && PATRONS[c.pat.id]) {
    const k = favRank(c.pat.v), o = {};
    for (const q in PATRONS[c.pat.id].b) o[q] = PATRONS[c.pat.id].b[q] * k;
    add2(o);
  }
  if (c.free) add2(FREEB);
  if (w === "fist") add2(schoolBonus(c));
  if (b.aspd || b.reach && w === "spear") W2 = Object.assign({}, W2, { sp: (W2.sp || 1) * (1 + Math.min(0.45, b.aspd || 0)), r: W2.r + (w === "spear" ? b.reach || 0 : 0) });
  const atk = wi ? wi.atk * upK(we.u || 0) : 2, stat = st[W2.st] * (W2.st2 ? 0.82 : 1) + (W2.st2 ? st[W2.st2] * 0.3 : 0);
  const pow = (6 + c.lvl * 1.6 + stat * 1.05 * W2.m + atk) * (1 + (W2.mag ? b.mag : b.dmg)), mpow = (6 + c.lvl * 1.6 + st.int * 1.1 + atk * (W2.mag ? 1 : 0.45)) * (1 + b.mag);
  const hp = Math.round((130 + c.lvl * 24 + st.hp * 14) * (1 + b.hp)), mp = Math.round((80 + c.lvl * 4 + st.int * 4) * (1 + b.mp));
  return { st, b, w, W: W2, pow, mpow, hp, mp, armor, red: 100 / (100 + Math.max(0, st.def * 3 + armor * 2)) * (1 - Math.min(0.6, b.def)), crit: Math.min(0.75, 0.05 + (W2.crit || 0) + st.luck * 4e-3 + st.per * 2e-3 + b.crit), critK: 1.7 + st.per * 4e-3 + (b.critd || 0), spd: 1 + Math.min(0.6, b.spd + st.agi * 25e-4), stam: 100 + b.stam, regHP: 0.01, regMP: 2.2 + st.int * 0.05 + mp * 0.012, luck: st.luck * 0.01 + b.luck, price: 1 - Math.min(0.25, st.cha * 3e-3 + (b.price || 0)), heal: 1 + b.heal };
}
var canWear = (c, id) => {
  const it = ITEMS[id];
  if (!it || !it.slot) return "\u042D\u0442\u043E \u043D\u0435\u043B\u044C\u0437\u044F \u043D\u0430\u0434\u0435\u0442\u044C";
  if (it.lv > c.lvl) return "\u041D\u0443\u0436\u0435\u043D " + it.lv + " \u0443\u0440\u043E\u0432\u0435\u043D\u044C";
  if (it.heavy && c.cls === "genius") return "\u0413\u0435\u043D\u0438\u0439 \u0430\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u0438 \u043D\u0435 \u043D\u043E\u0441\u0438\u0442 \u0442\u044F\u0436\u0451\u043B\u0443\u044E \u0431\u0440\u043E\u043D\u044E";
  return "";
};
var cache = /* @__PURE__ */ new Map();
var AR = { aoe: ["r"], leap: ["r"], spin: ["r"], zone: ["r"], cone: ["L"], rain: ["r", "R"], orbit: ["r"] };
function skill(id, v = 0, r = 1, B2) {
  const ar = B2 && B2.area || 0, pk = B2 && B2.petk || 0, bd = B2 && B2.buffdur || 0, k = id + "|" + v + "|" + r + (ar || pk || bd ? "|" + ar.toFixed(2) + pk + bd : "");
  if (cache.has(k)) return cache.get(k);
  const s2 = SKILLS[id];
  if (!s2) return null;
  const o = Object.assign({ id, nm: s2.n, ad: s2.ad, ty: s2.ty, mul: s2.mul, cd: s2.cd, mp: s2.mp, an: s2.an, c: s2.c, wk: s2.w, ic: s2.ic, lv: s2.lv, v, r }, s2.p), m = v && s2.v[v - 1] && s2.v[v - 1][2];
  o.r = s2.p && s2.p.r;
  if (m) for (const q in m) {
    if (q === "mul" || q === "cd") o[q] = +(o[q] * m[q]).toFixed(3);
    else o[q] = m[q];
  }
  o.rank = r;
  o.mul *= 1 + (r - 1) * 0.12;
  if (ar && AR[o.ty]) {
    for (const q of AR[o.ty]) if (o[q]) o[q] = +(o[q] * (1 + ar)).toFixed(2);
  }
  if (pk && o.look === "ghost" && o.dt) o.dt /= 2;
  if (bd && o.party && o.buff && o.t) o.t *= 1 + bd;
  cache.set(k, o);
  return o;
}
var maxHits = (s2) => s2.once ? 1 : s2.ty === "zone" ? Math.ceil((s2.dur || 5) / (s2.dt || 0.6)) + 1 : s2.ty === "orbit" ? Math.ceil(s2.t / s2.dt) + 1 : s2.ty === "ad" ? s2.n || 1 : s2.ty === "grab" ? s2.n + 2 : s2.ty === "proj" ? (s2.n > 1 ? 3 : 1) + (s2.boom ? 1 : 0) : s2.ty === "rain" ? Math.ceil((s2.n || 1) * 0.6) : s2.charges ? s2.charges : (s2.n || 1) + (s2.endboom ? 1 : 0);
var skillKnown = (c, id) => {
  const s2 = SKILLS[id];
  if (!s2 || s2.lv > c.lvl) return false;
  if (s2.w === "*") return true;
  if (s2.w === "ad") return c.cls === "genius" && (c.kn || []).includes(s2.ad);
  if (s2.w === "class") return !!c.cls && s2.cls === c.cls;
  if (s2.w === "sub") return !!c.sub && SUBS[c.sub].sk.includes(id);
  const w = eqItem(c.eq.weapon);
  return s2.w === (w ? w.w : "fist");
};
function styleOf(c) {
  const s2 = c.style, tot = Math.max(1, Object.values(s2.w).reduce((a2, b) => a2 + b, 0)), kl = Math.max(1, s2.kills), w = {};
  for (const k in WT) w[k] = (s2.w[k] || 0) / tot;
  const melee = 1 - (w.bow + w.staff + w.tome + (w.chakram || 0));
  return { w, melee, dist: 1 - melee, kills: s2.kills, dodge: Math.min(1, s2.dodges / (kl * 0.7 + 8)), solo: s2.solo / kl, duo: s2.duo / kl, party: s2.party / kl, tank: Math.min(1, s2.dmgIn / Math.max(1, s2.dmgOut) * 5), low: Math.min(1, s2.low / tot * 3), heal: Math.min(1, s2.heal / Math.max(1, s2.dmgOut) * 2.2), crit: Math.min(1, s2.crit / kl * 0.6), back: Math.min(1, s2.back / kl * 0.5), deaths: s2.deaths, kinds: Object.keys(s2.kinds).length, quest: Math.min(1.4, s2.quests / 11), inst: Math.min(1, s2.inst / 6), pvp: Math.min(1, s2.pvpw / 5), pain: Math.min(1.4, s2.dmgIn / Math.max(1, s2.dmgOut) * 4.2), trade: s2.trade, night: s2.night / kl, run: s2.walk / 1e3, chat: s2.chat, poly: Object.keys(WT).filter((k) => (s2.w[k] || 0) / tot > 0.06).length, pots: s2.pots, gather: s2.gather, luck: c.stats.luck || 0 };
}
function offerClasses(c) {
  const m = styleOf(c), A3 = Object.values(CLASSES).map((k) => [k.id, k.f(m), k.u]).filter((q) => q[1] > 0), u = A3.filter((q) => q[2]).sort((a2, b) => b[1] - a2[1]), r = A3.filter((q) => !q[2]).sort((a2, b) => b[1] - a2[1]);
  const L2 = u.slice(0, r.length > 2 ? 2 : 1).map((q) => q[0]);
  for (const q of r) if (L2.length < 3) L2.push(q[0]);
  return u.length ? [L2[u.length > 1 ? 2 : 1], L2[0], L2[u.length > 1 ? 1 : 2]] : L2;
}

// src/net/proto.js
var F = { dodge: 1, guard: 2, air: 4, combat: 8, stealth: 16, dead: 32, sprint: 64, down: 128 };
var S = 64;
var Y = 256 / (Math.PI * 2);
var yawB = (a2) => Math.round((a2 % (Math.PI * 2) + Math.PI * 2) * Y) & 255;
var bYaw = (b) => b / Y;
function decMove(d) {
  return { x: d.getInt16(1) / S, y: d.getInt16(3) / S, z: d.getInt16(5) / S, yaw: bYaw(d.getUint8(7)), sp: d.getUint8(8) / 16, f: d.getUint8(9), dist: d.getUint16(10) };
}
var PB = 13;
var MB = 11;
function encSnap(t, P, M3) {
  const b = new ArrayBuffer(8 + P.length * PB + M3.length * MB), d = new DataView(b);
  d.setUint8(0, 2);
  d.setUint32(1, t >>> 0);
  d.setUint8(5, P.length);
  d.setUint16(6, M3.length);
  let o = 8;
  for (const p of P) {
    d.setUint16(o, p.id);
    d.setInt16(o + 2, p.x * S);
    d.setInt16(o + 4, p.y * S);
    d.setInt16(o + 6, p.z * S);
    d.setUint8(o + 8, yawB(p.yaw));
    d.setUint8(o + 9, Math.min(255, p.sp * 16));
    d.setUint8(o + 10, p.f);
    d.setUint8(o + 11, Math.ceil(p.hp / p.hpMax * 255));
    d.setUint8(o + 12, p.st || 0);
    o += PB;
  }
  for (const m of M3) {
    d.setUint16(o, m.id);
    d.setInt16(o + 2, m.x * S);
    d.setInt16(o + 4, m.z * S);
    d.setUint8(o + 6, yawB(m.yaw));
    d.setUint16(o + 7, Math.max(0, Math.ceil(m.hp / m.hpMax * 65535)));
    d.setUint8(o + 9, m.stt || 0);
    d.setUint8(o + 10, Math.min(255, (m.spd || 0) * 16));
    o += MB;
  }
  return b;
}

// net/grids.json
var grids_default = { arkanum: { st: 1.5, x0: -100, z0: -208, w: 201, h: 244, n: 43567, b: "////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////j////////////////////////////////x////////////////////////////////87/v//////////////////////////////f/z///////////////////////9////////////////////////////////////////////////////////////////////7/////////////////////////////////////////////////////////////////9/////8///////////////////////////v////+P////////////////////////////////P///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8/////////////////////////////////f/7///////////////////////////////////////////////////////////////////7/////////////////////////////7/////+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+/////////////////////////v///////////////////////////////////7////////////////////////////////////////v//////////////////////////////////////////////////////////////////////////////////////////37////9//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////n////////////////////////////////D////////////////////////////////w////////////////////////////////8f/v////////////////////////////////7///////////////////////////////////////////////////8D/P//////////////////////////////AMD/////////////////////////////fwAA/P/////////n/////////////////z8AAPD/////////x/////////////////8/AACA/////////4//////////////////PwAAAP7///////8f/////////////////z8AAAD4//////////////////////////8/AAAA4P//////////////////////////PwAAAMD/////////+////////////////z8AAAAA/////////+P///////////////9/AAAAAPz///////+D////////////////fwAAAAD4////////D//////7//////////8AAAAA4P///////z//////x///////////AAAAAMD//////////////wf//////////wEAAACA//////////////8P/v////////8DAAAAAP7/////////////f/7/////////AwAAAAD8/////////////////////////wMAAAAA+P////////////////////////8PAAAAAPD/////////////////////////HwAAAADg/////////////////////////z8AAAAAwP////////////////////////9/AAAAAID/////////////P/z//////////wAAAAAA/////////////3/4//////////8BAAAAAP7/////////////8P//////////BwAAAAD8/////////////+Pf/////////w8AAAAA/P////////////////9//P////8fAAAAAPj///////////////////j/////fwAAAADw///////////////////x//////8AAAAA8P//////////////////4///////AQAAAOD/////////////5////////////wcAAADg/////////////4/P//////////8fAAAAwP////////////8PH//////////7PwAAAMD/////////////Px/+//////////8AAADA//////////////8//P//////////AwAAwP////////////////z//////////w8AAMD///////////////////////////9/AADA//////////////////8//v///////wEA4P//////////////////f/z///////8PAPD////////////////////w/////////wD8////////////////////8/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////H/7/////////////////////AAD8/////z/8/////////////////////wEA+P////8/+P////////////////////8HAPD///////D/////////////////////DwDg///////7///////////////n/////x8AwP//////////////////////z/////8/AID//////////////////////5//////QQAA//////////////////////8//weAA4MAAP7/////////////////////f/4PAAf+AQD8///////////////////////8/////wMA+P///////////////////w8A+P//4+cHAPD//////////////////////wOA/8fPDwDg//////////////////////8HAP///x8AwL////////////////////////////8/AID/////////////////////////////fwAA//////////////////////////////8AAP7/////////////////////fwDw//j/AQD8//////////////////////8A4P/x8wMA+P//////////////////////+f///+cHAPD///////7///////////////P/////DwDg///////////////////////n/wBwYBAAwP//////////////////////z/8B4MAgAID//////////////////////5//////fwAA//////////////////////8///////8AAP7/////////B///////////////////AQD8/////////w/+/////////////////wMA+P////////8f/P////////////////8DAPD/////////P/j/////////////////BwDg//9/AP/////4////////////////////////fwD4///////////////x/////////////z8A4P//////////////4/////////////8/AID//////////////8f/////////////PwAA/v////////////+P/////////////z8AAPj/////////////H/////////////9/AADw///w///3////////////////////fwAAwP//4f////////////////////////8AAID//8P/////////////////////////AAAA/v+H/////////////////////////wEAAPz/D/////////////////////////8DAAD4////////////////////////////BwAA8P///////////////////////////w8AAOD///////////////////////////8fAADA////////////////////////////PwAAgP8P/////8/n/////+H///////////8AAID/HwAAAACADwAAAADA////////////AQAA/zv8////Hx//////h////////////wMAAP5//P///////////x////////////8PAAD+//3///////8H//9/////////////HwAA/P/7////g/8PDv7///7//////////38AAPz/9////wf/Hxz8///9////////////AQD8/+////8P/j84+P//+////////////wcA/P/f////H/x/8P////f///////////8/AP7/v///////////H/zv/////////////+P//3//g//g///+/z/43////////////////////gf/wf////9/8L////////////////////0P/oPh/geD/+B///////////////////87HPwHw/8PBv/B4f7/////////////////dzj4D4b/Hwz+/8P9/////////////////+/w//8P/z8Y/P+H+//////////////////f4f//////////D/f/////////////////v//////////////v/////////////////3/////g/////z/43////////////////////gf/wf////9/8L////////////////////0P/oPB/wf//+B////////////////////7H/wHg/8P/v/B//7/////////////////dzj4Dwb/H/z/g//9/////////////////+9w8P8P/j/4////+//////////////////f4eD/////////D/f/////////////////v8P//////////x/u/////////////wf4/3+H//////8H8P8/3P////////////8BAP///v//////D+B/cLj///////////9/AAD4//0P/oPB/x/A/+B/////////////fwAAwP/7H/wHg/8/gP/B//7//////////z8AAAD/9z/4Dwb/fwD/g//9//////////8/AAAA/O9/8B8M/v8A/gf/+///////////PwAAAPDf/+D/////Afz///f//////////z8AAADAv4fB/////wP4///v//////////8/AAAAAH8P////////////3///////////fwAAAAD8Hv4/4P///////7///////////38AAAAA+D3wYcD//////w9///////////9/AAAAAOB74MOA//////8f/v7//////////wAAAADA98GHAb//////P/z9//////////8BAAAAAO+DDwP+/////3/4+///////////AQAAAAAO/////////////+H//////////wMAAAAAHP7////////////D//////////8HAAAAADD8//////H/////h///////////BwAAAABg/P/////B/////x///////////w8AAAAAwP3/////g/////9///////////8fAAAAAID7/////wf///////7/////////PwAAAAAA1/////8f///////9/////////38AAAAAAO7/////////////+///////////AAAAAADcHxz8////////8Pf//////////wEAAAAAuD84+P///////+Hv//////////8DAAAAAHB/cPD////3///D3///////////DwAAAADg/uDg/////9//h7///////////x8AAAAAwP3///9///v///9///////////8/AAAAAMD7/9///9//H/7///7/////////fwAAAACA9///////Pxz8f/D9//////////8BAAAAgO///////z84+P/g+///////////AwAAAADf//////9/cPD/wff//////////w8AAAAAvj8YeDD4/+D//4Pv//////////8fAAAAAH5/MPBg8P/B//8H3///////////fwAAAAD+/mDgweD//////7////////////8BAAAA/v3BwIPB//////9/////////////BwAAAPz7//////////////7//////////x8AAAD89//////////////9//////////9/AAAA/u//////////////+////////////wEAAP7f////////////B/f///////////8PAAD+v////////////w/u////////////fwCA/3//Hzxw8P/D//8f3P////////////8HwP//Pjh44OD/h///P7j//////////////////31w8MDB/w////9////////////////////74OCBg/8f/v////7/////////////////98HBAwf/P/z////9/////////////////++D/////////w//+//////////////////f//////////8f/vf/////////////////v///////////P/zv/////////////////3///////////3/43////////////////////v8f/OD/g////7////////////////////3/P/jB/wf///9////////////////////7/3/wg/8P/v////7/////////////////9//////////////9/////////////////8//////////////+f///////w8=", pts: { gate: [0, -64, 0], gateIn: [0, -58, 3.14], gateOut: [0, -70, 0], guildDoor: [19.5, 0, 1.57], hallIn: [24.4, 0, 1.57], reception: [29.5, -6.5, 0], read00: [29.4, 5.7, 0], read01: [30.6, 5.7, 0], read20: [32.9, 5.7, 0], read21: [34.1, 5.7, 0], officeDoor: [36.9, 1.6, 1.57], officeIn: [39.6, 1.6, 1.57], armchair: [43.6, -8.3, -0.75], clerk: [-12.2, -10.1, 0.88], reg: [-10.7, -8.8, 4.02], board: [-9, -58.6, 3.14], tavernDoor: [-27, -5.2, 0], merchant: [0, 12.3, 3.14], market: [0, 10, 0], bench: [-9.6, 6.4, -4.13], farmer: [25.4, 31.5, 1.57], garden: [34, 34, 0], cellar: [12.2, -12.2, 3.14], cellarOut: [12.2, -11.8, 0], temple: [5.4, -18.6, 1.57], templeFront: [4.6, -21.6, 1.57], crate: [15.4, -12.9, 0], train: [-34, -51.6, 3.14], trainIn: [-32.8, -55.6, 3.14], meadow: [-55, -150, 0], meadowIn: [-40, -138, -2.4], mine: [61, -110, 1.57], mineOut: [52, -110, -1.57], fieldSpawn: [0, -72, 3.14], grave: [-28, -75.2, 1.57], mineSpawn: [68, -110, 1.57], swamp: [8.5, -175.8, 2.72], swampOut: [7.3, -173.2, -0.42], bard: [-81.7, -201.9, -2.3], tavOut: [-88, -195.3, 3.14], tavIn: [-88, -201.3, 3.14], tavBar: [-88.5, -209.2, 3.14], tavMaid: [-90.4, -210.9, 0], vboard: [-95.5, -197.4, 2.44], kutan: [-62, -277.6, 0], camp: [-62, -270, 0], campGate: [-62, -251, 3.14], bfGate: [14.6, -299.8, 0], bfStone: [13, -288.8, 3.14], bfIn: [2, -280, 0], bfEnter: [-30, -276, 1.57], bfOut: [44, -268, 1.57], village: [-99, -186, 3.14], vilOut: [-96, -214, 3.14], wolfRoad: [-42, -262, 1.57], caveW: [30, -300, 2.4], den: [31, -299, 2.6], arena: [-59.6, 0, -1.57], arenaOut: [-57.2, 0, 1.57], dvStatue: [150, -232.8, 3.14], dvIn: [146, -211, 3.14], dvWall: [148.3, -236.6, 3.14], road3: [97, -166, 1], stone3: [104, -159, 0], slayDoor: [40.4, -36, 1.57], dojoDoor: [39.9, -22, 1.57] } }, crypt: { st: 1, x0: -12, z0: -3, w: 25, h: 82, n: 880, b: "ADgAAHAAAOAAAMABAIADAAAHAAAOAAAcAAA4AABwAADgAADAAQDABwCADwAAHwAAPgAAfAAA+AAA8AEA4AMAwAcAgA8AAB8AAD4AAHwAAPgAAPABAOADAMAHAIAPAAAfAAA+AAB8AAD4AADwAQDgAwDABwCADwAAHwAAPgAAfAAA+AAA8AEA4AMAwAcAgA8AAB8AAD4AAHwAAPgAAPABAOADAMAHAIAPAAAOgP///////////5//P6///9r//7f//+/////////3/9/L/5/2///t///7////////////8v+n/f9/+////v//////////v/z/af//3/7/v////////wM=", pts: { in: [0, -1.4, 0], stairsEnd: [0, 11, 0], doors: [0, 49.6, 0], hallIn: [0, 53, 0], boss: [0, 65, 3.14], portal: [0, 72.8, 3.14] } }, swamp: { st: 1, x0: -44, z0: -44, w: 89, h: 89, n: 5500, b: "AAAAAMD/BwAAAAAAAAAA/P//AQAAAAAAAAD///8fAAAAAAAAwP////8BAAAAAADg/////w8AAAAAAPD/////fwAAAAAA+P//////AwAAAAD4//////8PAAAAAPz//////38AAAAA/P///////wEAAAD8////////BwAAAPz///////8fAAAA/P///////38AAAD8/////////wEAAPz/7////f//BwAA/P////////8fAAD8/////////38AAPz//////////wEA/P//7///////BwD4//////////8PAPj//f///////z8A+P///f///////wDw////////////AfD////////v//8H4P/////////+/w/g////////////P8D///////////9/wP//+/////////+B/////////////wP/////h+//////B/////8BgP////8f/v///wEA/P///z/8////AQDw////f/z///8DAMD/v///+f///wcAAP/////z//7/DwAA/v///+f/+/8PAAD4////z//v/z8AAOD////f/7//fwAAwP/f////////AAAA/v////////8BAAD8/////9///wMAAPD/////////AwAAwP////////8HAACA/////////wcAAAD+////////DwAAAPz///////8PAAAA8P///////x8AAADg///////1PwAAAOD///////9/AAAAwP////////8AAADA//7/9////wEAAMD////n////AwAAwP///8////8PAADg////n////y8AAPj//v4//////wAA/P///3/8////AwD8////f/j///8/APz/////8P////8B/v/////B/////////////4H/////////////A/////////////8H/P/+/////////wf4////////////D+D//9////////8PwP///////////x8A/////v//////HwD+//////9///8/APj//////////z8A4P//////+///PwDA///7//9///9/AAD//////////38AAPz//3//////fwAA8P////////9/AADA/////////38AAAD///v/////fwAAAPz///////9/AAAA8P///////38AAADA////////fwAAAAD///////9/AAAAAPz//////38AAAAA4P//////PwAAAACA//////8/AAAAAAD8/////x8AAAAAAOD/////DwAAAAAAAP////8HAAAAAAAA8P///wEAAAAAAAAA//9/AAAAAAAAAADA/wcAAAAAAA==", pts: { log1: [-22, 23.1, 2.93], in: [0, 41, 3.14], shore: [0, 18.6, 3.14], rest: [-20.4, 21.4, 0], portal: [5, 38, 0], lag: [0, 0, 0] } }, sewer: { st: 1, x0: -23, z0: -106, w: 75, h: 114, n: 1521, b: "ABAEAAAAAAAAAIAgAAAAAAAAAAD8AQAAAAAAAADgDwAAAAAAAAAAfwAAAAAAAAAA+AMAAAAAAAAAwB8AAAAAAAAAAP4AAAAAAAAAAPAHAAAAAAAAAIA/AAAAAAAAAAD8AQAAAAAAAADgDwAAAAAAAAAAfwAAAAAAAAAA+AMAAAAAAAAAwB8AAAAAAAAAAP4AAAAAAAAAAPAHAAAAAAAAAIA/AAAAAAAAAAD8AQAAAAAAAADgDwAAAAAAAAAAfwAAAAAAAAAA+AMAAAAAAAAAwB8AAAAAAAAAAP4AAAAAAAAAAPAHAAAAAAAAAIA/AAAAAAAAAAD8AQAAAAAAAADgDwAAAAAAAAAAfwAAAAAAAAAA+P////9/AAAAwP//////BwAAAP7/////PwAAAPD//////wEAAID//////w8AAAD8/////38AAADA//////8DAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACA//9/AAAAAAAA/P//BwAAAAAA4P//PwAAAAAAAP///wEAAAAAAPj//w8AAAAAAMD//38AAAAAAAD+//8BAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAD/////////AAD8////////BwDg////////PwAA/////////wEA+P///////w8AwP///////38AAPz///////8BAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAACAPwAAAAAAAAAA/AEAAAAAAAAA4A8AAAAAAAAAAH8AAAAAAAAAAPgDAAAAAAAAAMAfAAAAAAAAAAD+AAAAAAAAAADwBwAAAAAAAAAAHwAAAAAAAA==", pts: { in: [-2.6, 1.4, 3.14], p1: [2.6, -20, 3.14], p2: [14, -31.6, 1.57], p3: [27.5, -52, 3.14], p4: [10, -76.6, -1.57], heap: [-5.4, -99, 3.14], dead1: [-16, -34, 0], dead2: [44, -56, 0], orb: [-8, -119.3, 3.14], ruin: [-8, -110.4, 3.14] } }, pack: { st: 1, x0: -17, z0: -170, w: 30, h: 182, n: 2118, b: "AAD8AAAAfwAAwB8AAPADAAD8AAAAfwAAwB8AAPAHAAD/AwDg/wMA/P8BAP9/AOD/PwD4/w8A/v8DgP//AOD/PwD4/w8A/v8DgP//AOD/PwDw/wcA/P8BAP4/AAD+BwCA/wAA4D8AAPgPAAD+AwCA/wAAwD8AAPAPAAD8AwAA/wEAwH8AAPAfAAD8BwAA/wEAwH8AAPAfAAD8AwAA/wAA4B8AAPwDAAD/AADgHwAA+AcAAP4AAMA/AADwBwAA/gEAgH8AAPAPAAD8AwCAfwAA4B8AAP4DAOD/AwD+/wNA//8B+P//AP//f8D//x/4//8P/v//w/////H//3/4//8f/v//x/////H//3/8//8P////h/////H//3/8//8f/v//g////8D//x/w//8H+P//APT/HwD8fwMA/j8AAP4DAIA/AADgBwAA+AEAAH4AAIAfAADwBwAA/AEAAH8AAMAPAADwAwAA/AAAAD8AAOAPAAD4AwAA/AAAgB8AAOAHAAD4AQAAfgAAwA8AAPAHAAD8AQAAPwAAwA8AAPADAAD8AACAPwAA4A8AAPgHAAD8AQAA/wAAgD8AAMAfAADwBwAA/AMAAP4AAIB/AADAHwAA8A8AAPgDAAD+AQAAfwAAwP8AAPj/AAD/fwDg/z8A/P8fAP//B+D//wP4//8A/v8/wP//H/D//wf8//8B//9/gP//D+D//wP4//8A/P8fAP//B4D//wDA/x8A4P8DAOA/AADwBwAA/AEAAH8AAMAfAADwBwAA/AEAAH8AAMAfAADgBwAA/AEAAH8AAMAfAADwBwAA/AEAAH8AAMAfAADwBwAA/AEAAH8AAMAfAADwBwAA/AEAAH8AAMAfAADwBwAA/AEAAH8AAMAfAADwBwAA/AEAAH8AAIAPAADAAQA=", pts: { camp: [-4, -100, 0], torch: [3.8, -106.3, 0], rot: [2, -88.6, 3.14], door: [4, -168.4, 3.14], throne: [4, -211.6, 0], hall: [4, -178, 3.14], boss: [4, -197, 0], in: [0, 4, 3.14], c1: [0, -32, 3.14], rest: [7.4, -27.6, -2.2], tun: [-9, -60, 3.14], m1: [4.6, -131, 3.14], cave: [4, -152, 3.14] } }, hall: { st: 1, x0: -16, z0: -16, w: 33, h: 33, n: 1089, b: "/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wE=", pts: { in: [0, 11, 3.14], c: [0, 0, 0] } }, arena: { st: 1, x0: -17, z0: -13, w: 35, h: 27, n: 745, b: "AOA/AADg/w8A4P//A4D//z8A////B/z//3/w////h//+/z/+9///8////9/////////////////////////////////////////3////n//////4///8w////x/8//9/wP///wH4//8DgP//DwDg/w8AAPgPAAA=", pts: { bnL0: [-7.8, 67.8, 1.57], bnL1: [-7.8, 72.2, 1.57], bnR0: [7.8, 67.8, -1.57], bnR1: [7.8, 72.2, -1.57], desk: [3.4, 69.7, 3.14], girl: [3.4, 67.4, 0], in: [0, 74.6, 3.14], ready: [0, 65.4, 3.14], L: [-10, 0, 1.57], R: [10, 0, -1.57], c: [0, 0, 0] } }, guild: { st: 1, x0: -12, z0: -29, w: 25, h: 36, n: 731, b: "///////////////////////////////////////////////////////////////////////v//////////////////8/8P8B4P8DwP8HgP8PAP8fAP4/APx/APj/APD/AeD/A8D/B4D/DwD/HwD+PwA=", pts: { desk: [2.6, -0.2, 3.14], brun: [2.6, -2.7, 0], in: [0, 5.4, 3.14], yard: [0, -10.6, 3.14], troll: [5, -23, 0], dojo: [80, 7.6, 3.14], ringA: [80, 1, 3.14], ringB: [80, -2.8, 0] } }, n_market: { st: 1, x0: -53, z0: -54, w: 108, h: 109, n: 8817, b: "AAAAAAAw/GEAAAAAAAAAAAAA8MMffgAAAAAAAAAAAPA//OF/AAAAAAAAAADA/8Mf/h8AAAAAAAAAgP8//OH/DwAAAAAAAAD+/8Mf/v8DAAAAAAAA+P///////wAAAAAAAOD///////8/AAAAAAAA////////3wcAAAAAAPz/////////AQAAAADg/////////z8AAAAAAP//////////BwAAAAD8//////////8BAAAA4P//////////PwAAAAD//7/9//+///8HAAAA+P//+////////wAAAMD///////////8fAAAA/v///////9///wMAAPD///////////9/AACA/////////////w8AAPj/////////////AADA/////////////x8AAP7/////////////AwDw//7//////////38AAP/3////////////BwD4v///3///3/////8AwP///3/////3////HwD8//////////////8B4P//////////////PwD+////////////f/8D8Pf/////////////fwD///////////////8H+P/////////////f/4D///////////////8P+P//5////////////8D//3/6//////////8f/P///////////////+H///////////////8//v///////////////+P////7//////////8//v//v///////7/////P////7///////+//9/////v///////7/////f////7//////////9////////f/9///////weA//////j/+P//////APj///+H/w///////w+A///7//j/+P/+////APj/v///////7////w+A///7///////+////APj/v///j///7////w+A/////z/g////////APj/////A/7//////w+A/////x/A////////APj/////Afz//////w+A/////x/A////////APj/////A/7//////w+A/////z/g////////APj/v///j///7////w+A///7///////+////APj/v///////7////w+A///7//j/+P/+////APj///+H/w///////w+A///v//j/+P/3///////////f/9////////f///////////////9/////v///////7/////f////7///////+//9//v//v///////7////+P///////////////8//v///////////////+P///////////////8//P///////////////8H7//////////////8fOP///////////////4D7//////////////8P+P///////////////wD///////////////8H8P//////////////fwD+//////////////8D4P///////////v//PwD8//v///////////8BwP///9//////////HwD4////v/////////8AAP/////////z////BwDw/////////////38AAP7/////////////AwDA////////////+x8AAPj///////////vzAACA//////////8fHg8AAPD///////////BhAAAA/v//////fwAIMQAAAMD///////8HABgDAAAA+P/f////fwDYcQAAAAD///////8HgB8HAAAA4P///v//fwD4MQAAAAD8v/////8HgP8BAAAAAP////3/fwD4BwAAAADg//////8HgD8AAAAAAPz/////fwD4AQAAAAAA/////////wcAAAAAAOD///////8/AAAAAAAA+P///////wAAAAAAAAD+//////8DAAAAAAAAgP//////DwAAAAAAAADA/////x8AAAAAAAAAAPD/3/9/AAAAAAAAAAAA8P//fwAAAAAAAAAAAADw/38AAAAAAAA=", pts: { smith: [-23.9, -13, 1.57], armor: [-23.9, -5.4, 1.57], tailor: [-23.9, 5.4, 1.57], jewel: [-23.9, 13, 1.57], bower: [23.9, -13, -1.57], mage: [23.9, -5.4, -1.57], alch: [23.9, 5.4, -1.57], food: [23.9, 13, -1.57], fancy: [-13.7, -29.3, 0.5], master: [13.7, -29.3, -0.5], auc: [-13.5, 29.3, 3.14], clan: [-42.3, 0, 1.57], bank: [-31.3, -31.4, 0.78], guild: [13.5, 31.1, 3.14], brun: [18.9, 28.6, 2.64], cook: [-30.4, 34.5, 3.14], bard: [-39.4, 22.6, 2.4], tele: [30, -30, -0.79], train: [29.9, 5.4, -1.97], gate: [0, -53.6, 0], in: [0, 26, 3.14], ring: [44, 0, 0] } }, n_garden: { st: 1, x0: -27, z0: -43, w: 55, h: 83, n: 1976, b: "AAAAPgAAAAAA4P8AAAAAAPz/AQAAAAD//wEAAADg//8DAAAA8P//AQAAAPz//wEAAAD///8BAACA////AAAA4P///wAAAPD//38AAAD4//8/AAAA/v//PwAAAP///x8AAID///8PAADA////BwAA4P///wMAAPD///8BAADw//9/AAAA+P//PwAAAPz//x8AAAD8//8HAAAA/v//AwAAAP7//wMAAAD+//8HAAAA/////wAAAP7///8BAAD+////AQAA/P///wEAAPDh//8BAAAA4P//AAAAAOD//wAAAADw/3/gDwDg//8//B/A////H/+f/////8/////////3////////+////////////////3////////+//////+//z////x/g/+P//z8A4P/w/38AAMAf+P8/AAAAAPz/PwAAAAD8/z8AAAAA/v9/AAAAAP7//z8AAAD+//9/AAAA/v//fwAAAPz//38AAAAA/v9/AAAAAPz/PwAAAAD8/z8AAAAA/P8fAAAAAP7/DwAAAAD//wcAAACA//8DAAAAwP//AQAAAOD//wAAAADw/38AAAAA8P8fAAAAAPj/DwAAAAD4/wMAAAAA+P8AAAAAAPg/AAAAAAD8HwAAAAAA/g8AAAAAAP8HAAAAAID/AwAAAADA/wEAAAAA4P8AAAAAAPB/AAAAAAD4PwAAAAAA/B8AAAAAAP4PAAAAAAD/BwAAAAAA/wEAAAAAgP8AAAAAAIA/AAAAAAAABwAAAA==", pts: { in: [0, 30, 3.14] } }, n_demon: { st: 1, x0: -15, z0: -60, w: 31, h: 105, n: 1837, b: "APgPAID/PwDg/z8A/P9/AP//f8D//3/g//8/+P//P/7//z////+f////L/////n/////////////////////////////////////////////l///P/n////8//9//P//H/z//wf+//8D/v//AP7/PwD8/wcA//8HwP//B6D//wLw//8B/P//Af7//wDn/3OA8/85wPn/HOD8fw7w//8H+P//A/j//wD0/18A/v8/AP7/DwD+/wMA//8BwP//AeD//wD4//8A/P9/APz/H4D//z/A//8f4P//D/D//wf4//8D/P//Af7//wD8/x8A//8fgP//D4D//wPA//8BwP9/AMD/HwDA/wcAgP8AAAAfAACADwAAwAcAAOADAADwAQAA+AAAAHwAAAA+AAAAHwAAgA8AAMAHAADgAwAA8AEAAPgAAAB8AAAAPgAAAB8AAIAPAADgDwAA+A8AAP4PAAD/BwDA/wcA4P8DAPD/AQD4/wAA/H8AAP4/AAD/HwCA/w8AwP8HAMD/AQDg/wAA4D8AAOAPAADAAQA=", pts: { in: [0, 34, 3.14] } }, n_coast: { st: 1.5, x0: -80, z0: -77, w: 161, h: 136, n: 19054, b: "AAAAx/8BwP///c/HHwDg/////wcAAAD+//eP////Px88AOD/////DwH8+/////////////wTwP/////fA/7/////////////+//A//////8H//////////7//////4H//////w/+////////////////////////H/j///////////////////////9/8P/////////////////////////w//////////////////////////H/////////////////////////+/////////////////////////+X/////////////////////////4//////////////////////////H/////////////////////////8//////////////v///////////3/+///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////f//////////////////////////////////////////////////////////////////////////7///////////////////////////////////////////////////////////9////////////////////////////////////////3//////////////////////////////////////////7///////////////////////////////////////////+f///////9///////////////////////////////////////////////////////////////////////////////////////////////////////////////////7//////////////////////////f////////////////9///////9//////////////////////////j///////////////////////9/8P/////////////////////////h/////////////////////////8P/////////////////////////h/////////////////////////8f//+//////////////////////z/+/////////9/////////+7///f/z////////////////////P////+P///////////////////5/////w3////////////////////////+P/////////////////////////x/////////////////////////+P////////////////////////9x//////////////////////////P/7///////////////////////8//P///////////////////////3/4////////+///////////////f/D/////////////////////////4///////////////////////j/+H/////////////////////////4//////////////////////////H//////////////////////f//8P/v///////////////////z///x/8////////////////////f/7/f/j/////////////////////////8P/////////////////////////v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////f///////////////////////////////////////////////////////////P/////////////////////////8//////////////////////////3////////////////////////////+f/////////////////////////z//////////////////////////f/7//////////////////////////P//////A//////////////////B/////+cH/v///////////////8P//f//ww/8////////////////h/////8HH/j///////////////8B/////x/+/////////////////4P+////P///9///////////////B//////////D////////f/////8P/v////v//wf///////3//////x/8v///w///H/7/////////////P/j///+H//9////////////v//9/8P///w/////////////////////g////D/7//////////////////8H///9//v//////////////////D/////////////////////////8f/v/////////+/////////////z/4////////P/z/////////////f/D///////9/+P///////3//////wP/////////w///////////////h/////////+P//////////////+P////h////////////////////z////8P///////////////////+/////h//////////////////////+//8P//////////////////////3/////////////////////////+//////////////////////////3/////////////////////////+//////////////////////////3////////////////////////////////////////////////////3/////////v//////////////////////////////////////////////H///3//////////////////+7/w//////////////////H////+P+H////DwD8////9////wf////g/5////8NALj////////vB/z//8D/////PxgAcPj///////8f8P//wH////8fMADggP///////3/A///Ag////x9gAMAB+P///////4D//8AA////HwAAAAIAn/8B/P//A/7/AwD+//8fAAAAAAAAAAAA/v8P+P8PAPz//x8AAAAAAAAAAADg/z/4/wcA+P/fHwAAAAAAAAAAAAD+//j/AQDw//8fAAAAAAAAAAAAAMD//38AAOD//x8AAAAAAAAAAAAAAPz/DwAAwP//HwAAAAAAAAAAAAAAAHgAAACA//8fAAAAAAAAAAAAAAAAAAAAAAD//z8AAAAAAAAAAAAAAAAAAAAAAP7/PwAAAAAAAAAAAAAAAAAAAAAA8P8/AAAAAAAAAAAAAAAAAAAAAADA/z8AAAAAAAAAAAAAAAAAAAAAAAD/PwAAAAAAAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAA4B8AAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAA==", pts: { fish1: [-53, 30, 0.5], fish2: [-45, 27, -0.3], in: [0, -100, 0], coastA: [0, -108, 0], wreckG: [76, 40, 2.4] } }, n_frost: { st: 1.5, x0: -77, z0: -78, w: 155, h: 156, n: 21636, b: "AAAAAAAAcP4HAAAAAAAAzg94AAAAAAIAAMD/fwAAAAAAAPz/zwEAAAAQAAD4//8/AADgAAD8//8HAAAAgP8AAP///wMABB4A+P//PwAADuD/PwD5//8/ADzwAcD/////APD///8B+P///+/9/w8A/7///z+A////////////////Af7//f//Afz//////////////z/4/////w/g////////////////7///////gf///////////////////////w/8//////////////////////9/8P///////////////////////8P///////P///////////////8f/v////////////////////////P//7//////7/+/////////f/8f//////////////z////////7f/j////////////////////////D+//////////////////3///+P/7////////////3///////////x////////////////////////j////////////////////////3/8///////////+/v/f////////y////////////////////////////////////////////7//////////////3/////////////////v///////////////+////////f//////////////////////////7////////////////////////3////////////////////////v/////7////////////////////9/////////////////////////////////////////////////////////7//f/7//////////////////////+////////////////////////9/////////////////////////////////////////////////v/8///////////////e////////////3////////////+/3/////////v//////////////n////////////////////////H//////////////////////////4////////////////f///////g///////////////9////////w/4///////3/////7////////9/wP////f//////////////////wP8/////////f////////////8fwP///////+//////////////fwD///////////////////////8D/P//////////////////////H+D///////////////////////+A//////////////////////v/H/7////////////////////////g//////////////////v/////A///////////////////////vx/4////////////////////////wP///////////////v3//////w/+//////////////////////9/4P/f/////////////////////8H///////////////////////8f/v////////////////////////D///////////////////////4B////////////////////////D/j//////////////////////3/A////////////////////////A/7//////////////////////x/Q///////3////////////3///AP7/////P////////////////wfw////////////////7///////gP7//////////////3///////wf8/v3///////////////////8/4Pfv/////////////////////wH///////////////////////8P+P//////////////+////////8D//////////////9//+/////8P/v////////////////////////j//////////////////3/////n////////////////////+///f////////////////+/////////7f/////////////9/////////n////////////////////////3/8////////////////////////w////////////////////////w/+//////////////////////9/8P8//////////////////////wH///////////////////////8f+P///////////////////////4D//////////////////////38A/v//////////////////////A/D//////////////////////x+AP///////////////////////APz//////////////////////wfg//////////////////////8/gP///////////7///////////wH8/////////////P3///////8P8P/////////////v/////v//f4D///////////////////f///8H+P//////////////////////P4Df//////////////////////8D/P//////////////////////H8T///////////////////////9x////////////////////////j////////////////////////3/8////////////////////////x//////////////////////////+////////////////////////8////////////////////////7//////////////////////////////////////+////////////////////////9////////////////////////////////////////////////////////////////////////////////////////////////////////////////////83/v//////////////////////v/H//////////////3//7/////+N/////////////////3//z///T/z//////////////////////3/i//+//////////////////+//g/////////////////////9//R/4/////////////////////+//wP/////////////v/////////wf+/////////////////////98/8P///////////////////////wH////////////////////3//8P+P///3//////////////////f8D///////////////////////8D/v///+///////3//////////H/D///////////////////////+A////////////////////////B/z//////////////////////z/g////////////////////////Af////7//////////////////w/4///n//////////////////9/4P///////////////////////wP///////////////////////8P+P//////////////////////P8D/////////H/////////////8A///////////4//H/////////A/j/////////z/2P/////////w/A////////////f/z/////////AP7/7////////////////////wfg/3////////////////////8/gP///////////+///////////wH+//////////////////////8f8P/////////H/////////////8D/////////P/7//P////////8H//9//P3////4/8H///////n/f/wf8ABgAOz/h/8H/h/4H/8H/P/jH4ABAAAg4B/wP/D/AHAAAeB/Hx8AAAAAAAD/AP6APwSAAwgABPJ5AAAAAAAA+APgBxgAAAAAAAAAzAMAAAAAAAAAgD8AAAAAAAAAAAAGAAAAAAAAAAD8AQAAAAAAAAAAEAAAAAAAAAAA8A8AAAAAAAAAAAAAAAAAAAAAAIB/AAAAAAAAAAAAAAAAAAAAAAAA/AMAAAAAAAAAAAA=", pts: { in: [0, 104, 3.14], frostA: [0, 113, 3.14], cold1: [-4, 95, 0.6], cold2: [5.4, 93, -0.7], iceG: [0, -78, 0] } }, n_sand: { st: 1.5, x0: -78, z0: -78, w: 157, h: 157, n: 21467, b: "AAAAAAAAAPwPAAAAAABA+D8QAAAAADAAAA/s/wMAAAAAAPz//w8AAAAAzgHg4f//AwAAAACA////AwAADOD/4T////8HHDBwAPj///9hAODh/////////4AP/h8A/////x/A//////////8f/uf/A/D/////A/j/////////f3z8//8A/v////8A/P////////+Pj////+//////H8D///////////Hx//////////8H+P/////////////////D/////4D/////////////////P/j///8/+P////////////////+B/////wf/////////////////P8D/////8P////////////////8D0P///z/8////////////////fwAw/P//h/////////////////8HAAD//P9Q/////////////////wEAwB//H/D///////////////8/AAD4w/8B/v/3/////////////wEAAH7gP+D///7/////////f/8/AACAC/wH/P/////////////7/w8AAHCA/4T/////////////////AQAAHvif+P///////////////38AAOg3/x//////////////////nwCA/+f///////////////////8z4PP//////////////////////z/+///////////////////////////////////////////97//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7////////////////////////P/9///r///////////////////////////////////////////////////////////////////////9///////////////////////9/4P+/////////////v////////w/4////////////////////////Af/v///+/////////////////z/w////////////////5//////////////////7/////3/8///////f///////+////////g/////////v/////3////////3/g////////////////////////D/j////////n//+///////////8B//////////3//////9//////P+D//////////////8////////8H/P//////////////+f///////4H///////////////////////8f8P//////////////////////HwP+//////////////////////9DwP/////////////////3////fwD4//////////////////////8HwP///////////////////////wDw/////////////3////////8PAP7////////////f7////////wHA//////////////////////9/APj//////////////////////w8A////////////////////////AOD//////////////////////z8A/P//////////////////v///D4D/////////////9/////+H//8D8P///////////////////4D//wD+//////////////////8H4P8/wP///////////////////wD8/w/4///////z//////////8fAP//A/7//////////////////wPA/3+A/v////////+///3///x/APj/D9D//////////////////z8A/v8Df//8////////////////B8D//8D//////////////////38A+P8f+P//////////////////DwD+/4f////////////////+//8B+P//+P//////////73//////P4D//x////////////////////8P8P//8/////////f//////////wP+//////////////////////9/8P///////////////////8//////////////////////////+f//8f////7///////////5//////2/+//+P///////////f/+f/////3f///+H//////////////////7////8/+P///////////////////////wP///n///////////////////9/4P///////////////////////wf+//////////////////////9/4P///////////////////////wf4//////////////////////9/AP///////////////////////x/g3///////////////////////B/z///////////////////////+A////////////////////////B/j//////////////////////38A/////wf+//////z/////////H+D///9/gP//////P/////f///8H/P///wfg/////////////v///4D///9/APz///////////////8/+P///w8A/////////////////4f/////AeD//P//////////////wf///z8A/L///////////////3/4////B4D/////////////////D/////8A+P/////////////////j////PwD/////////////////f/7///8P8P/////////////////f/////4f///////////////////v///////////////////////+/////////////////////////////////////////////////////////////////9//////////////////////////////////////////////////////////////////////////g////////////////////////D/x/4P////////////+////////gPQ/8//////////////D/////H6D7/v////////////8//v////8H9P///////////////8H//////4D//Pn///////8///8/+P////8f4J8//////////////wf+/////wP49+f/////////D/v/wP//////4X///P/////////B/R/4/////38f/v7/////////P/D/A/////////Pv//////////8P/n/g//////////n//////////+P/D/7///////8///////////////8B/////////Of/////////3///P+D/////+b9//v////////////8H/P//////98///////////////4D/////8//+/P////////////8f+P//////x5///////////////wP////////88/////////////9/wP//////n3/+/////////////w/4///////zz///////////////gf//////f/74/////////////z/w//+f//8Pj///////////////B/7//////5/7/////////////3/A////////////////////////B/z//////////////////////3/g////////////////////////B/z///////////////////////8A/v//////////////////////D8D///////////////////////8B/P+///////////////f/////f9H///P///////////////////9//v/////////////////+/////8//////////////////////////+f///////////////////////7//7/+P///////+////////7///8/+Bf/DP///////h////z//5/z/+D/ADLBg4///jB/j/P374A/yAx38AGAAAAIT8Y/wA/wfAAQYAD/D4DwAAAAAAAA+AD4AHAABwAAAAHv8AAAAAAACAAfABAAAAAAAAAAAAAAAAAAAAACAA/gAAAAAAAAAAAAAAAAAAAAAAAMAXAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAA==", pts: { in: [0, 106, 3.14], sandA: [0, 114, 3.14], dry1: [-4, 95, 0.6], dry2: [4.6, 96.6, -1.2], tombG: [0, -101, 0] } } };

// src/net/adlist.js
var A2 = "#cfe8ff";
var F2 = "#ffb070";
var K2 = "#ff6a6a";
var S2 = "#d8b890";
var Z = "#e6dcff";
var Y2 = "#c8e06a";
var N = "#b8a8e8";
var W = "#9adcff";
var B = "#ffe2b0";
var ADA = {};
var ADK = {};
var ALIAS = {};
var M2 = (kind, ...L2) => {
  ADK[kind] = [];
  L2.forEach((a2, i) => {
    if (typeof a2 === "string") {
      ALIAS[kind + "_" + i] = a2;
      ADK[kind].push(a2);
      return;
    }
    const [o, n, d, z, c, P0, hits, cd0, T, p = {}] = a2, k = kind + "_" + i, id = "ad_" + k, P = P0 * (kind.startsWith("b_") ? 1.6 : 1.4), cd = cd0 >= 9 ? Math.round(cd0 * 0.85) : cd0;
    ADA[k] = { k, kind, i, o, n, d, z };
    ADK[kind].push(k);
    const mp = Math.round(4 + cd * 0.7);
    SKILLS[id] = { id, w: "ad", ad: k, lv: 1, n, ty: "ad", mul: +(P / Math.max(1, hits)).toFixed(3), cd, mp, an: "fight", ic: "adapt", c, d: d + (z ? " " + z : ""), from: o, p: Object.assign({ n: hits, T }, p), v: [] };
  });
};
M2("rabbit", ["\u041F\u0438\u043D\u043E\u043A", "\u0417\u0430\u044F\u0447\u0438\u0439 \u043F\u0438\u043D\u043E\u043A", "\u041F\u0440\u044B\u0436\u043E\u043A \u0438 \u0443\u0434\u0430\u0440 \u043E\u0431\u0435\u0438\u043C\u0438 \u043D\u043E\u0433\u0430\u043C\u0438 \u0432 \u0433\u0440\u0443\u0434\u044C.", "\u041E\u0442\u0434\u0430\u0447\u0430 \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0438 \u0432\u0430\u0441: \u0437\u0430\u043E\u0434\u043D\u043E \u0443\u0445\u043E\u0434\u0438\u0442\u0435 \u0438\u0437-\u043F\u043E\u0434 \u043E\u0442\u0432\u0435\u0442\u0430.", B, 2.8, 1, 5, 0.7, { r: 2.4, arc: 1.3, near: 1.5, D: 3, kb: 15, po: 34, inv: 0.5 }]);
M2("slime", ["\u0428\u043B\u0435\u043F\u043E\u043A", "\u041C\u043E\u043A\u0440\u0430\u044F \u043F\u043B\u0435\u0442\u044C", "\u041C\u044B\u0448\u0446\u044B \u0440\u0430\u0441\u0441\u043B\u0430\u0431\u043B\u044F\u044E\u0442\u0441\u044F, \u0440\u0443\u043A\u0430 \u0445\u043B\u0435\u0449\u0435\u0442, \u043A\u0430\u043A \u043C\u043E\u043A\u0440\u0430\u044F \u0442\u0440\u044F\u043F\u043A\u0430.", "\u0411\u0440\u043E\u043D\u044F \u043E\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043D\u0435 \u0441\u043F\u0430\u0441\u0430\u0435\u0442: \u0437\u0430\u0449\u0438\u0442\u0430 \u0432\u0440\u0430\u0433\u0430 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F.", W, 2.6, 1, 4.5, 0.5, { r: 2.9, arc: 1.6, near: 2, kb: 3, pen: 1, st: { weak: 3 } }]);
M2(
  "bslime",
  ["\u041A\u0438\u0441\u043B\u043E\u0442\u043D\u044B\u0439 \u0448\u043B\u0435\u043F\u043E\u043A", "\u0415\u0434\u043A\u0438\u0439 \u043F\u043E\u0442", "\u041A\u043E\u0436\u0430 \u0432\u044B\u0434\u0435\u043B\u044F\u0435\u0442 \u043F\u043E\u0442 \u043A\u0438\u0441\u043B\u0435\u0435 \u0443\u043A\u0441\u0443\u0441\u0430. \u0414\u0432\u0435 \u043F\u043E\u0449\u0451\u0447\u0438\u043D\u044B \u2014 \u0438 \u0432\u0440\u0430\u0433\u0430 \u0436\u0436\u0451\u0442.", "", Y2, 2.6, 2, 5, 0.65, { r: 2.4, arc: 1.5, near: 1.7, kb: 1, st: { poison: 5 } }],
  ["\u041A\u0438\u0441\u043B\u043E\u0442\u043D\u0430\u044F \u043B\u0443\u0436\u0430", "\u0416\u0435\u043B\u0443\u0434\u043E\u0447\u043D\u044B\u0439 \u0441\u043E\u043A", "\u041F\u043B\u0435\u0432\u043E\u043A \u043F\u043E \u0434\u0443\u0433\u0435: \u0442\u0430\u043C, \u043A\u0443\u0434\u0430 \u043F\u043E\u043F\u0430\u043B\u043E, \u0437\u0435\u043C\u043B\u044F \u0448\u0438\u043F\u0438\u0442 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", "\u0426\u0435\u043D\u0430: \u0433\u043E\u0440\u043B\u043E \u0441\u0430\u0434\u043D\u0438\u0442, 2% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", Y2, 3.6, 6, 9, 0.55, { r: 1.9, L: 10, dur: 4, dt: 0.7, cost: 0.02, st: { slow: 2, poison: 3 } }]
);
M2("bat", ["\u0423\u043A\u0443\u0441 \u043D\u0430 \u043B\u0435\u0442\u0443", "\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0439 \u0449\u0438\u043F\u043E\u043A", "\u0414\u0432\u0430 \u0449\u0438\u043F\u043A\u0430 \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0432 \u043F\u0440\u044B\u0436\u043A\u0435, \u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044F\u0441\u044C.", "\u0422\u0440\u0435\u0442\u044C \u0443\u0440\u043E\u043D\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u0435\u043C.", K2, 2.4, 2, 5, 0.5, { r: 2.2, arc: 1.4, near: 2.4, D: 3, leech: 0.33, kb: 0 }]);
M2(
  "wolf",
  ["\u0423\u043A\u0443\u0441", "\u0412\u043E\u043B\u0447\u044C\u044F \u0445\u0432\u0430\u0442\u043A\u0430", "\u041B\u0430\u0434\u043E\u043D\u0438 \u0441\u043C\u044B\u043A\u0430\u044E\u0442\u0441\u044F, \u043A\u0430\u043A \u0447\u0435\u043B\u044E\u0441\u0442\u0438, \u0438 \u0440\u0432\u0443\u0442 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443.", "\u0420\u0430\u043D\u0430 \u043A\u0440\u043E\u0432\u043E\u0442\u043E\u0447\u0438\u0442.", K2, 2.7, 1, 5, 0.6, { r: 2.5, arc: 1.2, near: 1.7, kb: 0, st: { bleed: 6 } }],
  ["\u0411\u0440\u043E\u0441\u043E\u043A", "\u0421\u043F\u0443\u0449\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430", "\u0422\u0435\u043B\u043E \u0441\u0436\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u0438\u0432\u0430\u0435\u0442 \u043A\u043E\u043B\u0435\u043D\u043E\u043C \u0432\u043F\u0435\u0440\u0451\u0434.", "\u0427\u0435\u043C \u0434\u0430\u043B\u044C\u0448\u0435 \u0446\u0435\u043B\u044C, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0443\u0434\u0430\u0440.", B, 3.9, 1, 9, 0.75, { r: 2.1, D: 5.2, near: 5, kb: 8, far: 0.12, po: 40, inv: 0.5, st: { stun: 0.6 } }]
);
M2(
  "swolf",
  ["\u0422\u0435\u043D\u0435\u0432\u043E\u0439 \u0443\u043A\u0443\u0441", "\u0423\u043A\u0443\u0441 \u0441 \u0438\u0437\u043D\u0430\u043D\u043A\u0438", "\u0428\u0430\u0433 \u0432 \u043E\u0431\u0445\u043E\u0434, \u043F\u043E\u043A\u0430 \u0432\u0440\u0430\u0433 \u043C\u043E\u0440\u0433\u0430\u0435\u0442, \u2014 \u0438 \u0445\u0432\u0430\u0442\u043A\u0430 \u0441\u0437\u0430\u0434\u0438 \u0437\u0430 \u0448\u0435\u044E.", "\u0423\u0434\u0430\u0440 \u0432 \u0441\u043F\u0438\u043D\u0443: +40% \u043A \u0448\u0430\u043D\u0441\u0443 \u043A\u0440\u0438\u0442\u0430.", N, 2.8, 1, 6, 0.65, { r: 2.5, arc: 2, near: 4, D: 6, crit: 0.4, kb: 0, inv: 0.35, st: { bleed: 4 } }],
  ["\u0422\u0435\u043D\u0435\u0432\u043E\u0439 \u0431\u0440\u043E\u0441\u043E\u043A", "\u0420\u044B\u0432\u043E\u043A \u0431\u0435\u0437 \u0442\u0435\u043D\u0438", "\u0420\u044B\u0432\u043E\u043A \u0442\u0430\u043A\u043E\u0439, \u0447\u0442\u043E \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0441\u0442\u0430\u0440\u0442\u0430 \u0435\u0449\u0451 \u0441\u0442\u043E\u0438\u0442 \u0432\u0430\u0448 \u0441\u0438\u043B\u0443\u044D\u0442.", "\u0412\u0440\u0430\u0433\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u0431\u044C\u044E\u0442 \u043F\u0443\u0441\u0442\u043E\u0442\u0443.", N, 3.8, 1, 9, 0.6, { r: 1.8, D: 7, near: 6.5, kb: 5, inv: 1.2, st: { bleed: 4 } }]
);
M2(
  "golem",
  ["\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u0440\u0443\u043A\u0430", "\u041A\u0443\u043B\u0430\u043A \u0432 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044F\u043A", "\u041C\u044B\u0448\u0446\u044B \u0441\u0436\u0438\u043C\u0430\u044E\u0442\u0441\u044F \u0442\u0430\u043A, \u0447\u0442\u043E \u043A\u0443\u043B\u0430\u043A \u0442\u0432\u0435\u0440\u0434\u0435\u0435\u0442. \u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E, \u0437\u0430\u0442\u043E \u043D\u0430\u0441\u043A\u0432\u043E\u0437\u044C.", "\u041F\u043E\u043A\u0430 \u0437\u0430\u043C\u0430\u0445\u0438\u0432\u0430\u0435\u0442\u0435\u0441\u044C, \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u043D\u044C\u0448\u0435.", S2, 3.3, 1, 6, 0.85, { r: 2.6, arc: 1.7, near: 1.8, wind: 0.42, kb: 9, po: 60, buff: { def: 0.5 }, t: 0.8 }],
  ["\u0423\u0434\u0430\u0440 \u043E\u0437\u0435\u043C\u044C", "\u0422\u043E\u043F\u043E\u0442", "\u041D\u043E\u0433\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043A \u0433\u0440\u0443\u0434\u0438 \u0438 \u043F\u0430\u0434\u0430\u0435\u0442 \u0432\u0441\u0435\u0439 \u0441\u0442\u043E\u043F\u043E\u0439.", "\u0417\u0435\u043C\u043B\u044F \u043F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u0440\u044F\u0434\u043E\u043C.", S2, 3.2, 1, 9, 0.75, { r: 3, wind: 0.32, kb: 4, po: 50, st: { stun: 1.1 } }]
);
M2(
  "egolem",
  ["\u0420\u0443\u0434\u043D\u044B\u0439 \u0437\u0430\u043C\u0430\u0445", "\u0417\u0430\u043C\u043E\u043A", "\u041E\u0431\u0435 \u0440\u0443\u043A\u0438 \u0432 \u0437\u0430\u043C\u043E\u043A \u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u0432\u043D\u0438\u0437, \u0431\u0443\u0434\u0442\u043E \u043A\u043E\u043B\u0443\u043D.", "\u0421\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443 \u043F\u043E\u0447\u0442\u0438 \u0443 \u043B\u044E\u0431\u043E\u0433\u043E.", S2, 3.6, 1, 7, 0.85, { r: 2.8, arc: 1.3, near: 1.8, wind: 0.36, kb: 3, po: 90 }],
  ["\u0421\u043E\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435", "\u041E\u0431\u0435\u0438\u043C\u0438 \u043D\u043E\u0433\u0430\u043C\u0438", "\u041F\u0440\u044B\u0436\u043E\u043A \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u2014 \u0438 \u043E\u0431\u0435 \u0441\u0442\u043E\u043F\u044B \u0432\u0431\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u0437\u0435\u043C\u043B\u044E.", "\u0414\u0432\u0435 \u0432\u043E\u043B\u043D\u044B: \u0432\u0442\u043E\u0440\u0430\u044F \u0441\u043B\u0430\u0431\u0435\u0435, \u043D\u043E \u0448\u0438\u0440\u0435.", S2, 4, 2, 11, 1, { r: 3.8, wind: 0.5, kb: 5, po: 40, st: { stun: 0.9 } }],
  ["\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u0431\u043E\u0440\u043E\u0437\u0434\u0430", "\u0412\u0441\u043F\u0430\u0448\u043A\u0430", "\u0423\u0434\u0430\u0440 \u043D\u043E\u0441\u043A\u043E\u043C \u0432 \u0437\u0435\u043C\u043B\u044E. \u0414\u0430\u043B\u044C\u0448\u0435 \u043A\u0430\u043C\u043D\u0438 \u043B\u0435\u0442\u044F\u0442 \u0441\u0430\u043C\u0438.", "\u0411\u043E\u0440\u043E\u0437\u0434\u0430 \u0431\u0435\u0436\u0438\u0442 \u0432\u043F\u0435\u0440\u0451\u0434 \u0438 \u043F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043F\u0443\u0442\u0438.", S2, 4.3, 1, 11, 0.7, { r: 1.5, L: 9, wind: 0.2, kb: 6, po: 45, st: { stun: 0.8 } }]
);
M2(
  "mandr",
  ["\u0425\u043B\u044B\u0441\u0442 \u043A\u043E\u0440\u043D\u0435\u043C", "\u041F\u043E\u0434\u0441\u0435\u0447\u043A\u0430", "\u041D\u043E\u0433\u0430 \u0438\u0434\u0451\u0442 \u043F\u043E \u043A\u0440\u0443\u0433\u0443 \u0443 \u0441\u0430\u043C\u043E\u0439 \u0437\u0435\u043C\u043B\u0438.", "\u0412\u0441\u0435 \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0430\u0434\u0430\u044E\u0442.", B, 2.4, 1, 6, 0.6, { r: 2.5, wind: 0.2, kb: 1, po: 34, st: { stun: 0.9 } }],
  ["\u041F\u043B\u0435\u0432\u043E\u043A \u0441\u043E\u043A\u043E\u043C", "\u0421\u0443\u0445\u043E\u0439 \u043F\u043B\u0435\u0432\u043E\u043A", "\u0429\u0451\u043A\u0438 \u043D\u0430\u0434\u0443\u0432\u0430\u044E\u0442\u0441\u044F, \u0438 \u0432\u043E\u0437\u0434\u0443\u0445 \u0432\u044B\u043B\u0435\u0442\u0430\u0435\u0442 \u043A\u043E\u0441\u0442\u043E\u0447\u043A\u043E\u0439.", "\u041F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u0433\u043B\u0430\u0437\u0430: \u0432\u0440\u0430\u0433 \u0442\u0435\u0440\u044F\u0435\u0442 \u043F\u0440\u0438\u0451\u043C \u0438 \u0431\u044C\u0451\u0442 \u0441\u043B\u0430\u0431\u0435\u0435.", A2, 2.6, 1, 5, 0.4, { r: 0.5, L: 11, wind: 0.18, kb: 3, st: { mute: 1.6, weak: 3 } }]
);
M2(
  "emandr",
  ["\u0423\u0434\u0430\u0440 \u043B\u043E\u0437\u043E\u0439", "\u041F\u043B\u0435\u0442\u044C \u0432 \u0434\u0432\u0430 \u043E\u0431\u043E\u0440\u043E\u0442\u0430", "\u0420\u0443\u043A\u0430-\u043F\u043B\u0435\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u043A\u0440\u0443\u0433\u0443 \u0434\u0432\u0430\u0436\u0434\u044B.", "", B, 3, 2, 7, 0.75, { r: 2.9, kb: 2, st: { slow: 2 } }],
  ["\u0412\u0438\u0437\u0433", "\u0421\u0432\u0438\u0441\u0442 \u0432 \u0434\u0432\u0430 \u043F\u0430\u043B\u044C\u0446\u0430", "\u0421\u0432\u0438\u0441\u0442, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0442\u0440\u0435\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u0441\u0442\u0435\u043A\u043B\u043E.", "\u0413\u043B\u0443\u0448\u0438\u0442 \u0438 \u043D\u0430 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043E\u0442\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u0440\u0438\u0451\u043C\u044B.", Z, 2.4, 1, 12, 0.8, { r: 4, wind: 0.3, kb: 1, st: { stun: 1.3, mute: 3 } }],
  ["\u0415\u0434\u043A\u0438\u0439 \u043F\u043B\u0435\u0432\u043E\u043A", "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u043A\u043E\u0441\u0442\u043E\u0447\u0435\u043A", "\u0422\u0440\u0438 \u043F\u043B\u0435\u0432\u043A\u0430 \u043F\u043E\u0434\u0440\u044F\u0434, \u043A\u0430\u0436\u0434\u044B\u0439 \u0447\u0443\u0442\u044C \u0437\u043B\u0435\u0435.", "\u041A\u0430\u0436\u0434\u043E\u0435 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043D\u0430 \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C.", A2, 3.3, 3, 7, 0.6, { r: 0.45, L: 12, wind: 0.15, grow: 0.25, kb: 1, st: { weak: 2 } }]
);
M2(
  "spider",
  ["\u0423\u043A\u0443\u0441 \u0445\u0435\u043B\u0438\u0446\u0435\u0440\u0430\u043C\u0438", "\u041F\u0430\u0443\u0447\u044C\u0438 \u043F\u0430\u043B\u044C\u0446\u044B", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0442\u044B\u0447\u043A\u0430 \u043F\u043E \u043D\u0435\u0440\u0432\u043D\u044B\u043C \u0443\u0437\u043B\u0430\u043C.", "\u0412\u0440\u0430\u0433 \u043D\u0435\u043C\u0435\u0435\u0442 \u0438 \u0435\u043B\u0435 \u0448\u0435\u0432\u0435\u043B\u0438\u0442\u0441\u044F.", N, 2.8, 4, 5.5, 0.6, { r: 2.4, arc: 1, near: 1.7, kb: 0, st: { slow: 3 } }],
  ["\u041F\u0430\u0443\u0442\u0438\u043D\u0430", "\u0423\u0437\u0435\u043B", "\u041F\u0430\u0443\u0442\u0438\u043D\u044B \u043D\u0435\u0442. \u0417\u0430\u0442\u043E \u0434\u0432\u0430 \u0449\u0435\u043B\u0447\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0431\u044C\u044E\u0442 \u0442\u043E\u0447\u043D\u043E \u043F\u043E\u0434 \u043A\u043E\u043B\u0435\u043D\u0438.", "\u041D\u043E\u0433\u0438 \u043D\u0435 \u0441\u043B\u0443\u0448\u0430\u044E\u0442\u0441\u044F \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", A2, 2.2, 2, 9, 0.55, { r: 0.5, L: 12, wind: 0.24, kb: 0, st: { root: 3 } }]
);
M2(
  "wisp",
  ["\u0425\u043E\u043B\u043E\u0434\u043D\u043E\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u0435", "\u041B\u0430\u0434\u043E\u043D\u044C \u043D\u0430\u0441\u043A\u0432\u043E\u0437\u044C", "\u041B\u0430\u0434\u043E\u043D\u044C \u043B\u043E\u0436\u0438\u0442\u0441\u044F \u043D\u0430 \u0433\u0440\u0443\u0434\u044C, \u0438 \u0443\u0434\u0430\u0440 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0441\u043E \u0441\u043F\u0438\u043D\u044B.", "\u0414\u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0438 \u0442\u0435\u043C, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u043F\u043E\u0437\u0430\u0434\u0438.", W, 2.9, 1, 5.5, 0.6, { r: 1.2, L: 5, near: 1.7, wind: 0.21, kb: 5, pen: 1 }],
  ["\u0411\u043B\u0443\u0436\u0434\u0430\u044E\u0449\u0430\u044F \u0434\u0443\u0448\u0430", "\u041A\u0440\u0443\u0447\u0451\u043D\u044B\u0439 \u0449\u0435\u043B\u0431\u0430\u043D", "\u041F\u0430\u043B\u0435\u0446 \u0437\u0430\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u0435\u0442 \u0432\u043E\u0437\u0434\u0443\u0445, \u0438 \u043E\u043D \u0441\u0430\u043C \u0438\u0449\u0435\u0442 \u0446\u0435\u043B\u044C.", "\u0421\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0437\u0430 \u0432\u0440\u0430\u0433\u043E\u043C.", A2, 2.9, 1, 5, 0.5, { r: 0.55, L: 17, wind: 0.285, kb: 5 }]
);
M2(
  "treant",
  ["\u0423\u0434\u0430\u0440 \u0432\u0435\u0442\u0432\u044C\u044E", "\u041E\u0433\u043B\u043E\u0431\u043B\u044F", "\u0412\u044B\u043F\u0440\u044F\u043C\u043B\u0435\u043D\u043D\u0430\u044F \u0440\u0443\u043A\u0430 \u043D\u0430 \u0445\u043E\u0434\u0443 \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u043D\u0435 \u043F\u0440\u0438\u0433\u043D\u0443\u043B\u0441\u044F.", "\u0411\u044C\u0451\u0442 \u043D\u0430 \u0431\u0435\u0433\u0443 \u0438 \u0440\u043E\u043D\u044F\u0435\u0442.", B, 3.2, 1, 7, 0.6, { r: 2, D: 4.2, near: 3.4, kb: 7, po: 45, st: { stun: 0.7 } }],
  ["\u041A\u043E\u0440\u043D\u0438", "\u041F\u0430\u043B\u044C\u0446\u044B \u0432 \u0437\u0435\u043C\u043B\u044E", "\u041F\u0430\u043B\u044C\u0446\u044B \u0443\u0445\u043E\u0434\u044F\u0442 \u0432 \u043F\u043E\u0447\u0432\u0443, \u0442\u043E\u043B\u0447\u043E\u043A \u0431\u0435\u0436\u0438\u0442 \u043F\u043E\u0434 \u043D\u0435\u0439 \u0438 \u0432\u044B\u043B\u0435\u0437\u0430\u0435\u0442 \u0443 \u0432\u0440\u0430\u0433\u043E\u0432 \u043F\u043E\u0434 \u043D\u043E\u0433\u0430\u043C\u0438.", "\u0414\u0435\u0440\u0436\u0438\u0442 \u0434\u0432\u043E\u0438\u0445 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.", S2, 3.4, 1, 10, 0.85, { r: 1.9, L: 12, wind: 0.27, kb: 0, st: { root: 2.4 } }]
);
M2(
  "mimic",
  ["\u041A\u0443\u0441\u044C", "\u041A\u0430\u043F\u043A\u0430\u043D", "\u0425\u043B\u043E\u043F\u043E\u043A \u043B\u0430\u0434\u043E\u043D\u044F\u043C\u0438 \u0441 \u0434\u0432\u0443\u0445 \u0441\u0442\u043E\u0440\u043E\u043D \u2014 \u0438 \u043D\u0435 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0435\u0442.", "\u0414\u0435\u0440\u0436\u0438\u0442 \u0432\u0440\u0430\u0433\u0430 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.", K2, 3, 1, 6, 0.6, { r: 2.5, arc: 1.4, near: 1.8, wind: 0.22, kb: 0, po: 30, st: { root: 1.6 } }],
  ["\u041F\u0440\u044B\u0436\u043E\u043A \u043F\u0430\u0441\u0442\u044C\u044E", "\u041C\u0435\u0434\u0432\u0435\u0436\u044C\u0438 \u043E\u0431\u044A\u044F\u0442\u0438\u044F", "\u041F\u0440\u044B\u0436\u043E\u043A, \u0437\u0430\u0445\u0432\u0430\u0442 \u0438 \u0442\u0440\u0438 \u0441\u0436\u0430\u0442\u0438\u044F \u0434\u043E \u0445\u0440\u0443\u0441\u0442\u0430.", "\u041A\u0430\u0436\u0434\u043E\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", K2, 4.4, 3, 10, 1, { r: 2.3, D: 5, near: 4.6, kb: 2, leech: 0.15, inv: 0.4, po: 18 }]
);
M2(
  "statue",
  ["\u041C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0443\u0434\u0430\u0440", "\u041E\u043A\u0430\u043C\u0435\u043D\u0435\u0442\u044C \u0438 \u0443\u0434\u0430\u0440\u0438\u0442\u044C", "\u041C\u0433\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0432\u044B \u2014 \u043A\u0430\u043C\u0435\u043D\u044C. \u041F\u043E\u0442\u043E\u043C \u043A\u0430\u043C\u0435\u043D\u044C \u0431\u044C\u0451\u0442 \u043B\u0430\u0434\u043E\u043D\u044C\u044E.", "\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0449\u0438\u0442 \u0432 8% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", S2, 3, 1, 7, 0.75, { r: 2.6, arc: 1.4, near: 1.8, wind: 0.4, kb: 8, shield: 0.08, t: 4, po: 45 }],
  ["\u041F\u0430\u0434\u0435\u043D\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0438", "\u041B\u043E\u043A\u0442\u0435\u043C \u043E\u0437\u0435\u043C\u044C", "\u041F\u0440\u044B\u0436\u043E\u043A \u0438 \u0432\u0441\u0435\u043C \u0432\u0435\u0441\u043E\u043C \u043D\u0430 \u043B\u043E\u043A\u043E\u0442\u044C.", "", S2, 3.8, 1, 9, 0.9, { r: 3.1, wind: 0.42, D: 3, near: 3.5, kb: 4, po: 60, st: { stun: 1 } }]
);
M2(
  "goblin",
  ["\u0420\u0443\u0431\u043A\u0430", "\u0420\u0435\u0431\u0440\u043E\u043C \u043B\u0430\u0434\u043E\u043D\u0438", "\u0414\u0432\u0430 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0440\u0443\u0431\u044F\u0449\u0438\u0445 \u0443\u0434\u0430\u0440\u0430, \u043A\u0430\u043A \u043F\u043E \u043F\u043E\u043B\u0435\u043D\u0443.", "", B, 2.7, 2, 4.5, 0.55, { r: 2.3, arc: 1.4, near: 1.6, kb: 1, po: 14 }],
  ["\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u0437\u0430\u043C\u0430\u0445", "\u0414\u0432\u043E\u0440\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u043C\u0430\u0445", "\u0420\u0430\u0437\u043C\u0430\u0448\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u044E\u0445\u0430 \u043D\u0430 \u0432\u0441\u0435\u0445 \u0441\u0440\u0430\u0437\u0443.", "\u0427\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u043E\u043F\u0430\u043B\u043E \u043F\u043E\u0434 \u0440\u0443\u043A\u0443, \u0442\u0435\u043C \u0431\u043E\u043B\u044C\u043D\u0435\u0435 \u043A\u0430\u0436\u0434\u043E\u043C\u0443.", B, 3, 1, 7, 0.6, { r: 2.7, arc: 2.8, near: 1.7, kb: 6, crowd: 0.12, po: 30 }]
);
M2("goblinA", ["\u0421\u0442\u0440\u0435\u043B\u0430", "\u041A\u0430\u043C\u0435\u0448\u0435\u043A \u0441 \u043F\u0430\u043B\u044C\u0446\u0430", "\u041A\u0430\u043C\u0435\u043D\u044C \u0441 \u0437\u0435\u043C\u043B\u0438 \u0441\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u043F\u0430\u043B\u044C\u0446\u0430 \u0441\u043E \u0441\u0432\u0438\u0441\u0442\u043E\u043C \u0441\u0442\u0440\u0435\u043B\u044B.", "\u041F\u0440\u043E\u0431\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0432\u044B\u043B\u0435\u0442; \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430 \u0431\u044C\u0451\u0442 \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", S2, 2.6, 1, 4.5, 0.45, { r: 0.45, L: 16, wind: 0.2, kb: 3, far: 0.05 }]);
M2(
  "goblinB",
  ["\u0414\u0443\u0431\u0438\u043D\u0430", "\u041D\u0430\u043E\u0442\u043C\u0430\u0448\u044C", "\u0422\u044B\u043B\u044C\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u043E\u0439 \u043A\u0443\u043B\u0430\u043A\u0430, \u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430.", "", B, 3, 1, 5.5, 0.6, { r: 2.4, arc: 2.2, near: 1.7, wind: 0.3, kb: 10, po: 40 }],
  ["\u041F\u0440\u044B\u0436\u043E\u043A \u0441 \u0434\u0443\u0431\u0438\u043D\u043E\u0439", "\u0411\u043E\u043C\u0431\u043E\u0447\u043A\u0430", "\u041F\u0440\u044B\u0436\u043E\u043A, \u043A\u043E\u043B\u0435\u043D\u0438 \u043A \u0433\u0440\u0443\u0434\u0438 \u2014 \u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u044B.", "\u041B\u0435\u0442\u0438\u0442 \u0442\u0443\u0434\u0430, \u0433\u0434\u0435 \u0432\u0440\u0430\u0433.", B, 3.7, 1, 9, 0.9, { r: 2.8, D: 6, near: 6, wind: 0.5, kb: 6, po: 50, inv: 0.5, st: { stun: 0.8 } }]
);
M2(
  "bandit",
  ["\u041A\u043E\u0441\u043E\u0439 \u0443\u0434\u0430\u0440", "\u041B\u0430\u0434\u043E\u043D\u044C-\u043A\u043B\u0438\u043D\u043E\u043A", "\u0420\u0435\u0431\u0440\u043E \u043B\u0430\u0434\u043E\u043D\u0438 \u0438\u0434\u0451\u0442 \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E, \u0447\u0442\u043E \u0440\u0435\u0436\u0435\u0442 \u0432\u043E\u0437\u0434\u0443\u0445.", "\u0420\u0430\u043D\u0430 \u043A\u0440\u043E\u0432\u043E\u0442\u043E\u0447\u0438\u0442.", A2, 2.7, 1, 5, 0.55, { r: 3.2, arc: 1.7, near: 2.2, wind: 0.2, kb: 1, st: { bleed: 5 } }],
  ["\u0412\u044B\u043F\u0430\u0434", "\u0412\u044B\u043F\u0430\u0434 \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438", "\u0421\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u043F\u0430\u043B\u044C\u0446\u044B \u0431\u044C\u044E\u0442, \u043A\u0430\u043A \u043E\u0441\u0442\u0440\u0438\u0451.", "\u0423\u0437\u043A\u043E, \u0434\u0430\u043B\u0435\u043A\u043E, +35% \u043A \u0448\u0430\u043D\u0441\u0443 \u043A\u0440\u0438\u0442\u0430.", A2, 3, 1, 6, 0.5, { r: 0.9, L: 4, near: 2.8, wind: 0.18, kb: 2, crit: 0.35 }]
);
M2(
  "banditA",
  ["\u0422\u044B\u0447\u043E\u043A", "\u041F\u043E\u0434 \u0440\u0451\u0431\u0440\u0430", "\u0422\u0440\u0438 \u0443\u0434\u0430\u0440\u0430 \u0432 \u043E\u0434\u043D\u0443 \u0442\u043E\u0447\u043A\u0443 \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043C \u0432\u0440\u0430\u0433 \u043E\u0445\u043D\u0435\u0442.", "\u0422\u0440\u0435\u0442\u0438\u0439 \u2014 \u0441\u0430\u043C\u044B\u0439 \u0437\u043B\u043E\u0439.", K2, 2.9, 3, 4.5, 0.55, { r: 2.2, arc: 1, near: 1.6, grow: 0.3, kb: 0 }],
  ["\u0411\u0440\u043E\u0441\u043E\u043A \u0441 \u043A\u0438\u043D\u0436\u0430\u043B\u0430\u043C\u0438", "\u041C\u0438\u043C\u043E \u0438 \u043F\u043E\u0434 \u0434\u044B\u0445", "\u041F\u0440\u043E\u0441\u043A\u0430\u043B\u044C\u0437\u044B\u0432\u0430\u0435\u0442\u0435 \u043C\u0438\u043C\u043E \u0438 \u043D\u0430 \u0445\u043E\u0434\u0443 \u0431\u044C\u0451\u0442\u0435 \u0432 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0435 \u0441\u043F\u043B\u0435\u0442\u0435\u043D\u0438\u0435.", "\u0412\u0440\u0430\u0433 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0432\u0434\u043E\u0445\u043D\u0443\u0442\u044C: \u043F\u0440\u0438\u0451\u043C\u044B \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0434\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", B, 3.7, 1, 9, 0.55, { r: 1.7, D: 6.4, near: 5, kb: 0, inv: 0.4, st: { mute: 2, slow: 2 } }]
);
M2(
  "banditB",
  ["\u0420\u0430\u0437\u043C\u0430\u0448\u0438\u0441\u0442\u044B\u0439 \u0443\u0434\u0430\u0440", "\u0410\u0442\u0430\u043C\u0430\u043D\u0441\u043A\u0430\u044F \u043E\u043F\u043B\u0435\u0443\u0445\u0430", "\u041E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u043B\u0430\u0434\u043E\u043D\u044C\u044E, \u0441 \u043E\u0442\u0442\u044F\u0433\u043E\u043C.", "\u0412\u0440\u0430\u0433 \u0435\u0449\u0451 \u043F\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0431\u044C\u0451\u0442 \u0441\u043B\u0430\u0431\u0435\u0435.", B, 3.1, 1, 6, 0.55, { r: 2.5, arc: 2, near: 1.7, wind: 0.2, kb: 7, po: 40, st: { weak: 5 } }],
  ["\u041C\u043E\u043B\u043E\u0442", "\u041F\u044F\u0442\u043A\u043E\u0439 \u0432 \u0437\u0435\u043C\u043B\u044E", "\u041D\u043E\u0433\u0430 \u0432\u0437\u043B\u0435\u0442\u0430\u0435\u0442 \u0432\u044B\u0448\u0435 \u0433\u043E\u043B\u043E\u0432\u044B \u0438 \u043F\u0430\u0434\u0430\u0435\u0442 \u0442\u043E\u043F\u043E\u0440\u043E\u043C.", "", S2, 3.8, 1, 9, 0.75, { r: 3.2, wind: 0.47, near: 2.6, kb: 3, po: 60, st: { stun: 1 } }],
  ["\u0420\u044B\u0432\u043E\u043A \u0430\u0442\u0430\u043C\u0430\u043D\u0430", "\u0422\u0430\u0440\u0430\u043D \u043F\u043B\u0435\u0447\u043E\u043C", "\u041F\u043B\u0435\u0447\u043E \u0432\u043F\u0435\u0440\u0451\u0434, \u0438 \u0431\u0435\u0433\u043E\u043C \u0441\u043A\u0432\u043E\u0437\u044C \u0441\u0442\u0440\u043E\u0439.", "\u0421\u0433\u0440\u0435\u0431\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u043F\u0435\u0440\u0435\u0434 \u0441\u043E\u0431\u043E\u0439.", B, 4, 1, 10, 0.7, { r: 1.7, D: 6.6, near: 5.5, kb: 13, po: 60, inv: 0.4 }]
);
M2(
  "knight",
  ["\u0414\u0432\u0443\u0440\u0443\u0447\u043D\u044B\u0439 \u0432\u0437\u043C\u0430\u0445", "\u041C\u0435\u0447 \u0438\u0437 \u0434\u0432\u0443\u0445 \u0440\u0443\u043A", "\u041E\u0431\u0435 \u0440\u0443\u043A\u0438 \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u043E\u0434\u0438\u043D \u043A\u043B\u0438\u043D\u043E\u043A, \u043A\u043E\u0440\u043F\u0443\u0441 \u0434\u043E\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u0435\u0442.", "\u0412\u043E\u043B\u043D\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0440\u0435\u0436\u0435\u0442 \u0434\u0430\u043B\u044C\u0448\u0435 \u0440\u0443\u043A.", A2, 3.2, 1, 6.5, 0.7, { r: 3.6, arc: 2.4, near: 2.2, wind: 0.29, kb: 5, po: 40 }],
  ["\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u0440\u0443\u0433", "\u041C\u0435\u043B\u044C\u043D\u0438\u0446\u0430", "\u0420\u0443\u043A\u0438 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0438 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043A\u0440\u0443\u0436\u0438\u0442\u0441\u044F \u0433\u043E\u043B\u043E\u0432\u0430.", "\u041C\u043E\u0436\u043D\u043E \u0434\u0432\u0438\u0433\u0430\u0442\u044C\u0441\u044F.", B, 4.4, 5, 11, 1.2, { r: 3.2, dt: 0.2, kb: 2, po: 10 }]
);
M2(
  "imp",
  ["\u0426\u0430\u0440\u0430\u043F\u0438\u043D\u0430", "\u0413\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043E\u0441\u0442\u044F\u0448\u043A\u0438", "\u0414\u0432\u0430 \u0445\u0443\u043A\u0430 \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E, \u0447\u0442\u043E \u043E\u0442 \u043A\u043E\u0436\u0438 \u0438\u0434\u0451\u0442 \u0434\u044B\u043C.", "\u041F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442 \u0442\u0440\u0435\u043D\u0438\u0435\u043C.", F2, 2.6, 2, 5, 0.55, { r: 2.2, arc: 1.4, near: 1.6, kb: 1, st: { burn: 4 } }],
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0440\u0438\u043A", "\u0418\u0441\u043A\u0440\u0430", "\u0429\u0435\u043B\u0447\u043E\u043A \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0432\u044B\u0441\u0435\u043A\u0430\u0435\u0442 \u0438\u0441\u043A\u0440\u0443, \u0432\u043E\u0437\u0434\u0443\u0445 \u0432\u0441\u043F\u044B\u0445\u0438\u0432\u0430\u0435\u0442.", "\u041F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442.", F2, 2.7, 1, 5, 0.45, { r: 0.5, L: 14, wind: 0.18, kb: 2, st: { burn: 4 } }]
);
M2(
  "werem",
  ["\u041A\u043E\u0433\u0442\u0438", "\u041D\u043E\u0433\u0442\u044F\u043C\u0438 \u043D\u0430\u0438\u0441\u043A\u043E\u0441\u044C", "\u041F\u0430\u043B\u044C\u0446\u044B \u0441\u043A\u0440\u044E\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0438 \u0440\u0432\u0443\u0442 \u0441\u0432\u0435\u0440\u0445\u0443 \u0432\u043D\u0438\u0437, \u043F\u0440\u0430\u0432\u043E\u0439 \u0438 \u043B\u0435\u0432\u043E\u0439.", "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435.", K2, 2.8, 2, 5, 0.6, { r: 2.5, arc: 1.5, near: 1.7, kb: 1, st: { bleed: 5 } }],
  ["\u0420\u044B\u0432\u043E\u043A \u043E\u0433\u043D\u0435\u043D\u043D\u044B\u043C \u0448\u0430\u0440\u043E\u043C", "\u0412\u044B\u0441\u0442\u0440\u0435\u043B \u0442\u0435\u043B\u0430", "\u0422\u0435\u043B\u043E \u0441\u0436\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0432 \u043F\u0440\u0443\u0436\u0438\u043D\u0443, \u0443\u0434\u0430\u0440 \u043F\u044F\u0442\u043A\u0430\u043C\u0438 \u2014 \u0438 \u0432\u044B \u0443\u0436\u0435 \u0437\u0430 \u0441\u043F\u0438\u043D\u0430\u043C\u0438. \u0412\u0440\u0430\u0433\u0438 \u0440\u0430\u0437\u043B\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u043A\u0435\u0433\u043B\u044F\u043C\u0438.", "\u0426\u0435\u043D\u0430: 7% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0438 \u043B\u043E\u043F\u043D\u0443\u0432\u0448\u0438\u0435 \u0441\u043E\u0441\u0443\u0434\u044B.", K2, 5.4, 1, 14, 0.75, { r: 2, D: 9.5, near: 9, wind: 0.26, kb: 14, cost: 0.07, po: 60, inv: 0.55, st: { bleed: 5 } }]
);
M2(
  "werew",
  ["\u0420\u043E\u0441\u0447\u0435\u0440\u043A \u043A\u043E\u0433\u0442\u0435\u0439", "\u041A\u0440\u0435\u0441\u0442-\u043D\u0430\u043A\u0440\u0435\u0441\u0442", "\u041E\u0431\u0435 \u0440\u0443\u043A\u0438 \u0440\u0432\u0443\u0442 \u0440\u0430\u0437\u043E\u043C, \u043A\u0440\u0435\u0441\u0442\u043E\u043C.", "\u0415\u0441\u043B\u0438 \u0432\u0440\u0430\u0433 \u0443\u0436\u0435 \u043A\u0440\u043E\u0432\u043E\u0442\u043E\u0447\u0438\u0442 \u2014 \u0443\u0440\u043E\u043D \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0432\u044B\u0448\u0435.", K2, 3, 1, 5, 0.6, { r: 2.5, arc: 1.6, near: 1.7, wind: 0.21, kb: 2, hurtk: 0.5, st: { bleed: 4 } }],
  ["\u0423\u0434\u0430\u0440 \u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430", "\u0412\u0435\u0440\u0442\u0443\u0448\u043A\u0430", "\u041F\u043E\u043B\u043D\u044B\u0439 \u043E\u0431\u043E\u0440\u043E\u0442 \u0438 \u043F\u044F\u0442\u043A\u0430 \u0432 \u0447\u0435\u043B\u044E\u0441\u0442\u044C.", "\u041F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442.", B, 3.6, 1, 8, 0.7, { r: 2.8, arc: 2.6, near: 1.9, wind: 0.28, kb: 11, po: 50, st: { stun: 0.6 } }]
);
M2(
  "cult",
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0440", "\u041A\u0438\u043D\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u043E\u043B\u043D\u0430", "\u0414\u043E\u043B\u0433\u0438\u0439 \u0437\u0430\u043C\u0430\u0445 \u2014 \u0438 \u0443\u0434\u0430\u0440 \u0432 \u043F\u0443\u0441\u0442\u043E\u0442\u0443. \u0412\u0435\u0442\u0435\u0440 \u043E\u0442 \u043A\u0443\u043B\u0430\u043A\u0430 \u0432\u0430\u043B\u0438\u0442 \u0434\u0435\u0440\u0435\u0432\u044C\u044F.", "", A2, 3.8, 1, 9, 0.75, { r: 9.5, arc: 1.1, wind: 0.34, kb: 17, po: 60 }],
  ["\u041F\u0435\u0447\u0430\u0442\u044C \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", "\u0410\u043F\u043F\u0435\u0440\u043A\u043E\u0442 \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430", "\u0423\u0434\u0430\u0440 \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445, \u0445\u043E\u0442\u044F \u0434\u043E \u0432\u0440\u0430\u0433\u0430 \u0434\u0435\u0441\u044F\u0442\u044C \u0448\u0430\u0433\u043E\u0432.", "\u0421\u0442\u043E\u043B\u0431 \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u043F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0434\u0432\u043E\u0438\u0445.", A2, 3.6, 1, 10, 0.7, { r: 2.1, L: 12, wind: 0.26, kb: 2, po: 50, st: { stun: 1.2 } }],
  ["\u041C\u043E\u043B\u0438\u0442\u0432\u0430", "\u0421\u0442\u0438\u0441\u043D\u0443\u0442\u044C \u0437\u0443\u0431\u044B", "\u041C\u044B\u0448\u0446\u044B \u0441\u0436\u0438\u043C\u0430\u044E\u0442\u0441\u044F \u0442\u0430\u043A, \u0447\u0442\u043E \u0440\u0430\u043D\u044B \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0441\u0430\u043C\u0438.", "\u041B\u0435\u0447\u0438\u0442 14% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", "#8affb0", 0, 0, 22, 0.9, { heal: 0.14, buff: { def: 0.2 }, t: 3 }]
);
M2(
  "b_golem",
  ["\u0420\u0430\u0437\u043C\u0430\u0445 \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u0430", "\u0420\u0443\u043A\u0430 \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u0430", "\u0423\u0434\u0430\u0440 \u0438\u0434\u0451\u0442 \u0441 \u043E\u043F\u043E\u0437\u0434\u0430\u043D\u0438\u0435\u043C: \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0430\u0448 \u043A\u0443\u043B\u0430\u043A, \u0441\u043B\u0435\u0434\u043E\u043C \u2014 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439, \u0438\u0437 \u0432\u043E\u0437\u0434\u0443\u0445\u0430.", "\u0411\u044C\u0451\u0442 \u0434\u0432\u0430\u0436\u0434\u044B, \u0432\u0442\u043E\u0440\u043E\u0439 \u0440\u0430\u0437 \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", A2, 3, 2, 7, 0.8, { r: 3.6, arc: 1.8, near: 2.4, wind: 0.22, kb: 11, mul2: 2.7, po: 45 }],
  ["\u0421\u043E\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435", "\u0417\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435", "\u041F\u0440\u044B\u0436\u043E\u043A \u0438 \u043E\u0431\u0430 \u043A\u0443\u043B\u0430\u043A\u0430 \u0432 \u0437\u0435\u043C\u043B\u044E.", "\u0412\u0441\u0435 \u0432\u043E\u043A\u0440\u0443\u0433 \u0432\u0430\u043B\u044F\u0442\u0441\u044F \u0441 \u043D\u043E\u0433.", S2, 5.4, 1, 14, 1.1, { r: 5.2, wind: 0.5, kb: 4, po: 90, st: { stun: 1.6 } }],
  ["\u0420\u0430\u0437\u043B\u043E\u043C", "\u0420\u0430\u0437\u043B\u043E\u043C", "\u041A\u0443\u043B\u0430\u043A \u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0435\u0442 \u0437\u0435\u043C\u043B\u044E, \u0442\u0440\u0435\u0449\u0438\u043D\u0430 \u0431\u0435\u0436\u0438\u0442 \u043D\u0430 \u0442\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043D\u0430 \u0435\u0451 \u043F\u0443\u0442\u0438 \u043B\u043E\u0432\u0438\u0442 \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043A\u0443\u043B\u0430\u043A \u0441\u043D\u0438\u0437\u0443.", S2, 5.6, 1, 14, 0.95, { r: 1.7, L: 13, wind: 0.35, kb: 5, po: 70, st: { stun: 1 } }],
  ["\u041A\u0430\u043C\u043D\u0435\u043F\u0430\u0434", "\u041A\u0430\u043C\u043D\u0435\u043F\u0430\u0434 \u043D\u0430\u043E\u0431\u043E\u0440\u043E\u0442", "\u0422\u043E\u043F\u043E\u0442 \u043F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438, \u0447\u0435\u0442\u044B\u0440\u0435 \u0443\u0434\u0430\u0440\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u0438\u0445 \u0432 \u043F\u043E\u043B\u0451\u0442.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043A\u0430\u043C\u0435\u043D\u044C \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0432\u043E\u0435\u0433\u043E.", S2, 5.2, 2, 14, 1.25, { r: 1.5, L: 14, wind: 0.32, kb: 5, po: 30, st: { stun: 0.5 } }],
  ["\u0417\u043E\u0432 \u043A\u0430\u043C\u043D\u044F", "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0442\u043E\u0432\u0430\u0440\u0438\u0449", "\u0412\u044B\u0440\u044B\u0432\u0430\u0435\u0442\u0435 \u0432\u0430\u043B\u0443\u043D \u0438 \u043A\u0430\u0442\u0438\u0442\u0435 \u0435\u0433\u043E \u0441\u043A\u0432\u043E\u0437\u044C \u0442\u043E\u043B\u043F\u0443.", "\u0412\u0430\u043B\u0443\u043D \u043A\u0430\u0442\u0438\u0442\u0441\u044F \u0442\u0443\u0434\u0430 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.", S2, 5.6, 2, 18, 1, { r: 1.9, L: 13, wind: 0.66, dur: 3.4, kb: 7, po: 50, st: { stun: 0.7 } }]
);
M2(
  "b_graz",
  ["\u0421\u0433\u0443\u0441\u0442\u043E\u043A \u0434\u0443\u0448\u0438", "\u0429\u0435\u043B\u0431\u0430\u043D \u0441 \u0434\u0432\u0443\u0445 \u0440\u0443\u043A", "\u0414\u0432\u0430 \u0441\u0433\u0443\u0441\u0442\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u043F\u043E\u0434\u0440\u044F\u0434, \u0441 \u043F\u0440\u0430\u0432\u043E\u0439 \u0438 \u0441 \u043B\u0435\u0432\u043E\u0439.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0441\u0430\u043C \u0434\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043A \u0446\u0435\u043B\u0438.", A2, 3.7, 2, 6, 0.55, { r: 0.5, L: 17, wind: 0.22, kb: 3 }],
  ["\u041C\u043E\u0433\u0438\u043B\u044C\u043D\u044B\u0435 \u0440\u0443\u043A\u0438", "\u0420\u0443\u043A\u0438 \u0438\u0437-\u043F\u043E\u0434 \u0437\u0435\u043C\u043B\u0438", "\u0422\u0440\u0438 \u0443\u0434\u0430\u0440\u0430 \u0432 \u0437\u0435\u043C\u043B\u044E \u2014 \u0438 \u0442\u0440\u0438 \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0445 \u043A\u0443\u043B\u0430\u043A\u0430 \u0432\u044B\u043B\u0435\u0437\u0430\u044E\u0442 \u043F\u043E\u0434 \u0432\u0440\u0430\u0433\u0430\u043C\u0438.", "\u0414\u0435\u0440\u0436\u0430\u0442 \u0437\u0430 \u043D\u043E\u0433\u0438.", S2, 4.8, 1, 13, 1.05, { r: 1.9, L: 13, wind: 0.35, kb: 0, po: 40, st: { root: 2.4 } }],
  ["\u041A\u043E\u043B\u044C\u0446\u043E \u043C\u0451\u0440\u0442\u0432\u044B\u0445", "\u041A\u0440\u0443\u0433\u0438 \u043F\u043E \u0432\u043E\u0434\u0435", "\u0422\u043E\u043F\u043E\u0442, \u043F\u043E\u0441\u043B\u0435 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0437\u0435\u043C\u043B\u044F \u0438\u0434\u0451\u0442 \u0432\u043E\u043B\u043D\u043E\u0439.", "\u0423 \u0441\u0430\u043C\u044B\u0445 \u0432\u0430\u0448\u0438\u0445 \u043D\u043E\u0433 \u0432\u043E\u043B\u043D\u0430 \u0435\u0449\u0451 \u0441\u043B\u0430\u0431\u0430; \u0447\u0435\u043C \u0434\u0430\u043B\u044C\u0448\u0435, \u0442\u0435\u043C \u0437\u043B\u0435\u0435.", S2, 5, 1, 13, 0.85, { r: 6.2, wind: 0.32, kb: 6, far: 0.09, po: 60, st: { slow: 3 } }],
  ["\u0417\u043E\u0432 \u043C\u0435\u0440\u0442\u0432\u0435\u0446\u043E\u0432", "\u0422\u0440\u043E\u0435 \u0438\u0437 \u043E\u0434\u043D\u043E\u0433\u043E", "\u0420\u044B\u0432\u043E\u043A \u0432 \u0442\u0440\u0438 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0440\u0430\u0437\u0443: \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0441\u0438\u043B\u0443\u044D\u0442\u044B, \u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0443\u0441\u043F\u0435\u0432\u0430\u0435\u0442 \u0443\u0434\u0430\u0440\u0438\u0442\u044C.", "", N, 5.2, 3, 16, 0.9, { r: 2.4, L: 9, kb: 4, inv: 0.8, po: 25 }],
  ["\u0422\u0451\u043C\u043D\u043E\u0435 \u0438\u0441\u0446\u0435\u043B\u0435\u043D\u0438\u0435", "\u0412\u0442\u043E\u0440\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435", "\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0432\u0434\u043E\u0445, \u0438 \u0441\u0435\u0440\u0434\u0446\u0435 \u043A\u0430\u0447\u0430\u0435\u0442 \u0437\u0430 \u0434\u0432\u043E\u0438\u0445.", "\u0428\u0435\u0441\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043F\u043E 2.5% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", "#8affb0", 0, 0, 24, 0.8, { buff: { regen: 0.025 }, t: 6 }]
);
M2(
  "b_urfeya",
  ["\u0425\u043B\u0451\u0441\u0442\u043A\u0438\u0439 \u0445\u0432\u043E\u0441\u0442", "\u0420\u044B\u0431\u0438\u0439 \u0445\u0432\u043E\u0441\u0442", "\u041E\u0431\u0435 \u043D\u043E\u0433\u0438 \u0432\u043C\u0435\u0441\u0442\u0435, \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u2014 \u0438 \u0445\u043B\u0451\u0441\u0442\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441\u0442\u0443\u043F\u043D\u044F\u043C\u0438.", "\u041E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0434\u0430\u043B\u0435\u043A\u043E.", W, 3.8, 1, 6.5, 0.75, { r: 2.9, arc: 2.6, near: 1.9, wind: 0.27, kb: 16, po: 45 }],
  ["\u0412\u043E\u043B\u043D\u0430", "\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435", "\u041D\u0430 \u043A\u043E\u043B\u0435\u043D\u044F\u0445 \u043F\u043E \u0437\u0435\u043C\u043B\u0435, \u043A\u0430\u043A \u043F\u043E \u043B\u044C\u0434\u0443, \u0438 \u0432\u0441\u0435\u0445 \u043F\u043E\u0434\u0440\u044F\u0434 \u043F\u043E\u0434 \u043D\u043E\u0433\u0438.", "\u041F\u043E\u043A\u0430 \u0441\u043A\u043E\u043B\u044C\u0437\u0438\u0442\u0435, \u043F\u043E \u0432\u0430\u043C \u043D\u0435 \u043F\u043E\u043F\u0430\u0441\u0442\u044C.", W, 4.6, 1, 11, 0.7, { r: 1.7, D: 8.6, near: 7.5, kb: 3, inv: 0.6, po: 50, st: { stun: 1 } }],
  ["\u041F\u0435\u0441\u043D\u044C \u0433\u043B\u0443\u0431\u0438\u043D", "\u0424\u0430\u043B\u044C\u0448\u0438\u0432\u0430\u044F \u043D\u043E\u0442\u0430", "\u0421\u043B\u0443\u0445\u0430 \u0443 \u0432\u0430\u0441 \u043D\u0435\u0442, \u0437\u0430\u0442\u043E \u0435\u0441\u0442\u044C \u043B\u0451\u0433\u043A\u0438\u0435.", "\u0412\u0440\u0430\u0433\u0438 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0445\u0432\u0430\u0442\u0430\u044E\u0442\u0441\u044F \u0437\u0430 \u0433\u043E\u043B\u043E\u0432\u044B.", Z, 3.4, 1, 14, 1.1, { r: 7.8, arc: 1.3, wind: 0.6, kb: 2, st: { stun: 2, weak: 5 } }],
  ["\u0412\u043E\u0434\u044F\u043D\u044B\u0435 \u0441\u0442\u043E\u043B\u0431\u044B", "\u0413\u0440\u0443\u043D\u0442\u043E\u0432\u044B\u0435 \u0432\u043E\u0434\u044B", "\u0423\u0434\u0430\u0440 \u0432 \u0437\u0435\u043C\u043B\u044E \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0432\u043E\u0434\u0443, \u0438 \u043E\u043D\u0430 \u0431\u044C\u0451\u0442 \u0432\u0432\u0435\u0440\u0445 \u043F\u043E\u0434 \u0432\u0440\u0430\u0433\u0430\u043C\u0438.", "\u041C\u043E\u043A\u0440\u044B\u0435 \u0432\u0440\u0430\u0433\u0438 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435.", W, 4.8, 1, 13, 0.95, { r: 2, L: 13, wind: 0.35, kb: 3, po: 45, st: { slow: 5 } }]
);
M2(
  "b_krok",
  ["\u0429\u0435\u043B\u0447\u043E\u043A \u043F\u0430\u0441\u0442\u0438", "\u041A\u0440\u043E\u043A\u043E\u0434\u0438\u043B\u044C\u044F \u0445\u0432\u0430\u0442\u043A\u0430", "\u0414\u0432\u0435 \u043B\u0430\u0434\u043E\u043D\u0438, \u043A\u0430\u043A \u0447\u0435\u043B\u044E\u0441\u0442\u0438: \u0445\u043B\u043E\u043F \u2014 \u0438 \u0440\u044B\u0432\u043E\u043A \u0441 \u043F\u0440\u043E\u0432\u043E\u0440\u043E\u0442\u043E\u043C.", "\u0420\u0432\u0451\u0442 \u0440\u0430\u043D\u0443: \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u043A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435.", K2, 4, 2, 7, 0.7, { r: 2.7, arc: 1.3, near: 1.9, wind: 0.2, kb: 0, po: 35, st: { bleed: 7 } }],
  ["\u0421\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435", "\u0412\u043E\u043B\u0447\u043E\u043A", "\u041F\u043E\u0434\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442\u0435 \u0432\u0440\u0430\u0433\u043E\u0432 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C \u0438 \u043D\u0435 \u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0435, \u043F\u043E\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u0435\u0441\u044C.", "\u0421\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u043A \u0441\u0435\u0431\u0435.", B, 5.2, 6, 13, 1.3, { r: 3.7, dt: 0.19, kb: 0, pullR: 4.6, po: 12 }],
  ["\u0422\u0430\u0440\u0430\u043D", "\u041D\u0430 \u0447\u0435\u0442\u0432\u0435\u0440\u0435\u043D\u044C\u043A\u0430\u0445", "\u0420\u0443\u043A\u0438 \u0432 \u0437\u0435\u043C\u043B\u044E \u0438 \u043D\u0430\u043F\u0440\u043E\u043B\u043E\u043C, \u043A\u0430\u043A \u0437\u0432\u0435\u0440\u044C.", "\u041F\u043E\u043A\u0430 \u0431\u0435\u0436\u0438\u0442\u0435, \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u043D\u0430 60% \u043C\u0435\u043D\u044C\u0448\u0435.", B, 5.2, 1, 13, 0.85, { r: 1.9, D: 9.5, near: 8.5, wind: 0.16, kb: 15, po: 80, buff: { def: 0.6 }, t: 1 }],
  ["\u041F\u0430\u0441\u0442\u044C", "\u041F\u0430\u0441\u0442\u044C \u0432 \u0448\u0435\u0441\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432", "\u0420\u0443\u043A\u0438 \u0432\u043E \u0432\u0435\u0441\u044C \u0440\u0430\u0437\u043C\u0430\u0445 \u2014 \u0438 \u0445\u043B\u043E\u043F\u043E\u043A. \u0414\u0432\u0435 \u0441\u0442\u0435\u043D\u044B \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0437\u0430\u0445\u043B\u043E\u043F\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0432\u0440\u0430\u0433\u0430\u0445.", "\u0421\u0434\u0432\u0438\u0433\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u0432 \u043E\u0434\u043D\u0443 \u0442\u043E\u0447\u043A\u0443.", A2, 5.2, 1, 14, 0.95, { r: 6, arc: 1.7, wind: 0.42, kb: 0, pullR: 6, po: 70, st: { stun: 1 } }]
);
M2(
  "b_queen",
  ["\u0425\u043B\u044B\u0441\u0442 \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u044B", "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u0430\u044F \u043F\u043E\u0440\u043A\u0430", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0443\u0434\u0430\u0440\u0430 \u043F\u043B\u0435\u0442\u044C\u044E: \u043F\u0440\u0430\u0432\u043E\u0439, \u043B\u0435\u0432\u043E\u0439, \u043F\u0440\u0430\u0432\u043E\u0439, \u043B\u0435\u0432\u043E\u0439.", "", B, 4, 4, 7, 0.95, { r: 3.4, arc: 2.2, near: 2.2, kb: 1, po: 12 }],
  ["\u0412\u0438\u0437\u0433 \u043A\u043E\u0440\u043E\u043B\u0435\u0432\u044B", "\u041A\u0440\u0438\u043A \u0434\u043E \u0445\u0440\u0438\u043F\u0430", "\u0412\u0434\u043E\u0445 \u0434\u043E \u0431\u043E\u043B\u0438 \u2014 \u0438 \u043A\u0440\u0438\u043A, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043B\u043E\u043F\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u043F\u043E\u043D\u043A\u0438.", "\u0426\u0435\u043D\u0430: 4% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F. \u0412\u0440\u0430\u0433\u0438 \u0433\u043B\u043E\u0445\u043D\u0443\u0442.", Z, 4.2, 1, 16, 1.25, { r: 6, wind: 0.8, kb: 5, cost: 0.04, st: { stun: 1.8, mute: 3 } }],
  ["\u0413\u0440\u0430\u0434 \u0441\u0435\u043C\u044F\u043D", "\u041F\u043E\u043B\u043D\u044B\u0439 \u0440\u043E\u0442", "\u041F\u043E\u043B\u043D\u0430\u044F \u0433\u0440\u0443\u0434\u044C \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0438 \u043F\u044F\u0442\u044C \u043F\u043B\u0435\u0432\u043A\u043E\u0432 \u043D\u0430\u0432\u0435\u0441\u043E\u043C.", "\u0413\u0434\u0435 \u0443\u043F\u0430\u043B\u043E \u2014 \u0442\u0430\u043C \u0438 \u043B\u043E\u043F\u043D\u0443\u043B\u043E.", Y2, 4.8, 2, 13, 1.1, { r: 2, L: 13, wind: 0.2, kb: 2, st: { weak: 4 } }],
  ["\u0417\u043E\u0432 \u0440\u043E\u0441\u0442\u043A\u043E\u0432", "\u0416\u043E\u043D\u0433\u043B\u0451\u0440", "\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u0430\u043C\u043D\u044F \u0438\u0437 \u0437\u0435\u043C\u043B\u0438 \u2014 \u0438 \u043F\u043E \u043A\u0440\u0443\u0433\u0443, \u043D\u0435 \u0434\u0430\u0432\u0430\u044F \u0443\u043F\u0430\u0441\u0442\u044C.", "\u041B\u0435\u0442\u0430\u044E\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u0432\u0430\u0441 \u043F\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434.", S2, 6, 8, 18, 0.7, { r: 3, dur: 5, dt: 0.6, kb: 2, po: 8 }],
  ["\u0416\u0438\u0432\u043E\u0439 \u0441\u043E\u043A", "\u0412\u0440\u0430\u0441\u0442\u0438 \u0432 \u0437\u0435\u043C\u043B\u044E", "\u0421\u0442\u043E\u043F\u044B \u0432\u0434\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u043F\u043E\u0447\u0432\u0443, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0440\u043E\u0432\u043D\u043E\u0435, \u043F\u0443\u043B\u044C\u0441 \u0440\u0435\u0434\u043A\u0438\u0439.", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043B\u0435\u0447\u0438\u0442 \u043F\u043E 4% \u0438 \u0433\u0430\u0441\u0438\u0442 35% \u0443\u0440\u043E\u043D\u0430.", "#8affb0", 0, 0, 24, 0.9, { buff: { regen: 0.04, def: 0.35 }, t: 4 }]
);
M2(
  "b_kutan",
  ["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043B\u0443\u0447", "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0449\u0435\u043B\u0431\u0430\u043D", "\u0420\u0443\u043A\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430, \u043F\u0430\u043B\u0435\u0446 \u0449\u0451\u043B\u043A\u0430\u0435\u0442 \u2014 \u0438 \u0432\u0440\u0430\u0433\u0430 \u0441\u043D\u043E\u0441\u0438\u0442 \u0441\u0433\u0443\u0441\u0442\u043A\u043E\u043C \u0432\u043E\u0437\u0434\u0443\u0445\u0430.", "\u0421\u0430\u043C\u044B\u0439 \u043F\u0435\u0440\u0432\u044B\u0439 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043F\u0440\u0438\u0451\u043C.", A2, 3.6, 1, 5, 0.5, { r: 0.6, L: 17, wind: 0.285, kb: 12, po: 45 }],
  ["\u041B\u0443\u0447 \u0448\u0430\u043C\u0430\u043D\u0430", "\u0417\u0430\u043B\u043F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438", "\u041E\u0431\u0435 \u043B\u0430\u0434\u043E\u043D\u0438 \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u0435\u0441\u044F\u0442\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u0432 \u0449\u0451\u043B\u043A\u0430\u044E\u0442 \u0440\u0430\u0437\u043E\u043C.", "\u0421\u0442\u0440\u0443\u044F \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u043F\u0440\u043E\u0448\u0438\u0432\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043F\u0440\u044F\u043C\u043E\u0439.", A2, 5.4, 1, 13, 0.75, { r: 1.1, L: 14.5, wind: 0.34, kb: 9, po: 60, pen: 1 }],
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u043A\u0440\u0443\u0433\u0438", "\u0425\u043B\u043E\u043F\u043A\u0438 \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0445\u043B\u043E\u043F\u043A\u0430 \u043B\u0430\u0434\u043E\u043D\u044F\u043C\u0438 \u2014 \u0438 \u0432\u043E\u0437\u0434\u0443\u0445 \u0440\u0432\u0451\u0442\u0441\u044F \u0443 \u0432\u0440\u0430\u0433\u043E\u0432 \u043D\u0430\u0434 \u0433\u043E\u043B\u043E\u0432\u0430\u043C\u0438.", "\u041E\u0442 \u0436\u0430\u0440\u0430 \u0437\u0430\u0433\u043E\u0440\u0430\u044E\u0442\u0441\u044F.", F2, 5, 2, 14, 1, { r: 2.3, L: 14, wind: 0.22, kb: 3, po: 25, st: { burn: 4 } }],
  ["\u0421\u043E\u0437\u044B\u0432 \u043F\u043B\u0435\u043C\u0435\u043D\u0438", "\u041A\u043B\u0438\u0447 \u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0438", "\u0417\u0432\u0430\u0442\u044C \u0432\u0430\u043C \u043D\u0435\u043A\u043E\u0433\u043E, \u0437\u0430\u0442\u043E \u043A\u043B\u0438\u0447 \u0437\u0430\u0432\u043E\u0434\u0438\u0442 \u0432\u0430\u0441 \u0441\u0430\u043C\u0438\u0445.", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u0443\u0440\u043E\u043D +20%, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C +15%.", F2, 0, 0, 22, 0.9, { r: 8, buff: { dmg: 0.2, spd: 0.15 }, t: 8, st: { weak: 4 } }],
  ["\u0428\u0430\u043C\u0430\u043D\u0441\u043A\u043E\u0435 \u043B\u0435\u0447\u0435\u043D\u0438\u0435", "\u041F\u043B\u044F\u0441\u043A\u0430 \u0443 \u043A\u043E\u0441\u0442\u0440\u0430", "\u0422\u043E\u043F, \u0442\u043E\u043F, \u0442\u043E\u043F, \u0442\u043E\u043F. \u041A\u0430\u0436\u0434\u044B\u0439 \u0448\u0430\u0433 \u043B\u0435\u0447\u0438\u0442 \u0438 \u0442\u043E\u043B\u043A\u0430\u0435\u0442 \u0437\u0435\u043C\u043B\u044E.", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0448\u0430\u0433\u0430 \u043F\u043E 3% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", "#ffd08a", 2.4, 4, 24, 2, { r: 3, dt: 0.48, heal: 0.03, hn: 4, kb: 3 }]
);
M2(
  "b_vorduk",
  ["\u0420\u0432\u0430\u043D\u044B\u0439 \u0443\u043A\u0443\u0441", "\u0420\u0432\u0430\u0442\u044C \u0433\u043B\u043E\u0442\u043A\u0443", "\u0411\u0440\u043E\u0441\u043E\u043A \u043A \u0433\u043E\u0440\u043B\u0443 \u0438 \u0445\u0432\u0430\u0442\u043A\u0430 \u043D\u0430\u043C\u0435\u0440\u0442\u0432\u043E.", "\u0420\u0430\u043D\u0435\u043D\u044B\u043C \u043D\u0438\u0436\u0435 \u0442\u0440\u0435\u0442\u0438 \u2014 \u043D\u0430 80% \u0431\u043E\u043B\u044C\u043D\u0435\u0435.", K2, 4, 1, 6.5, 0.65, { r: 2.6, arc: 1.3, near: 3.2, D: 3, wind: 0.2, kb: 0, exec: 0.8, st: { bleed: 5 } }],
  ["\u041F\u0440\u044B\u0436\u043E\u043A \u0432\u043E\u0436\u0430\u043A\u0430", "\u041F\u0440\u044B\u0436\u043E\u043A \u0445\u0438\u0449\u043D\u0438\u043A\u0430", "\u041F\u0440\u044B\u0436\u043E\u043A \u043D\u0430 \u0432\u0441\u044E \u043F\u043E\u043B\u044F\u043D\u0443, \u0440\u0443\u043A\u0430\u043C\u0438 \u0432\u043D\u0438\u0437.", "\u041B\u0435\u0442\u0438\u0442, \u0433\u0434\u0435 \u0431\u044B \u043D\u0438 \u0441\u0442\u043E\u044F\u043B \u0432\u0440\u0430\u0433.", N, 5, 1, 12, 0.95, { r: 2.8, D: 10.5, near: 10, wind: 0.5, kb: 5, inv: 0.55, po: 60, st: { stun: 1.1 } }],
  ["\u0412\u043E\u0439 \u0432\u043E\u0436\u0430\u043A\u0430", "\u0420\u044B\u043A \u0430\u043B\u044C\u0444\u044B", "\u041A\u0443\u043B\u0430\u043A\u0438 \u0441\u0430\u043C\u0438 \u0441\u0442\u0443\u0447\u0430\u0442 \u0432 \u0433\u0440\u0443\u0434\u044C, \u0438\u0437 \u0433\u043E\u0440\u043B\u0430 \u0438\u0434\u0451\u0442 \u0440\u044B\u043A.", "\u0412\u0441\u0435 \u0432\u043E\u043A\u0440\u0443\u0433 \u0446\u0435\u043F\u0435\u043D\u0435\u044E\u0442 \u043D\u0430 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", "#c08aff", 0, 1, 20, 1.6, { r: 8.5, kb: 0, st: { stun: 3 } }],
  ["\u0417\u043E\u0432 \u0441\u0442\u0430\u0438", "\u0421\u0442\u0430\u044F \u0438\u0437 \u043E\u0434\u043D\u043E\u0433\u043E", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0440\u044B\u0432\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u0432\u0440\u0430\u0433\u0430\u043C\u0438: \u043D\u0435 \u0443\u0441\u043F\u0435\u0432\u0430\u044E\u0442 \u043F\u043E\u043D\u044F\u0442\u044C, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0441.", "\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0440\u044B\u0432\u043A\u043E\u0432 \u043F\u043E \u0432\u0430\u043C \u043D\u0435 \u043F\u043E\u043F\u0430\u0441\u0442\u044C.", N, 5.6, 3, 16, 1, { r: 2.2, L: 10, dt: 0.2, kb: 2, inv: 1, po: 20 }]
);
M2(
  "b_orb",
  ["\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0437\u0440\u0435\u0437", "\u042D\u0445\u043E \u0443\u0434\u0430\u0440\u0430", "\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u043F\u0440\u044F\u043C\u043E\u0439. \u0427\u0435\u0440\u0435\u0437 \u043C\u0438\u0433 \u0432\u043E\u0437\u0434\u0443\u0445 \u0434\u043E\u0433\u043E\u043D\u044F\u0435\u0442 \u043A\u0443\u043B\u0430\u043A \u0438 \u0431\u044C\u0451\u0442 \u0435\u0449\u0451 \u0440\u0430\u0437.", "", A2, 4, 2, 6.5, 0.55, { r: 3, arc: 1.4, near: 1.9, wind: 0.15, kb: 4, po: 25 }],
  ["\u0412\u0441\u0442\u0440\u0435\u0447\u043D\u044B\u0439 \u0440\u0430\u0437\u0440\u0435\u0437", "\u041C\u0435\u0436\u0434\u0443 \u0434\u0432\u0443\u0445 \u043A\u0443\u043B\u0430\u043A\u043E\u0432", "\u0414\u0432\u0430 \u0443\u0434\u0430\u0440\u0430 \u0441 \u0434\u0432\u0443\u0445 \u0441\u0442\u043E\u0440\u043E\u043D \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u044E\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u0432\u0440\u0430\u0433\u0430.", "\u041E\u0433\u043B\u0443\u0448\u0430\u0435\u0442.", B, 4.2, 1, 8, 0.6, { r: 2.4, arc: 1.2, near: 1.7, wind: 0.22, kb: 0, po: 60, st: { stun: 1 } }],
  ["\u0420\u0430\u0441\u0441\u0435\u043A\u0430\u044E\u0449\u0438\u0439 \u0440\u044B\u0432\u043E\u043A", "\u0421\u043A\u0432\u043E\u0437\u044C", "\u0412\u044B \u0443\u0436\u0435 \u043F\u043E\u0437\u0430\u0434\u0438, \u0430 \u0443\u0434\u0430\u0440 \u0435\u0449\u0451 \u043D\u0435 \u0441\u043B\u0443\u0447\u0438\u043B\u0441\u044F.", "\u0423\u0440\u043E\u043D \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u043B\u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0438 \u0431\u044C\u0451\u0442 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043F\u0443\u0442\u0438.", A2, 5.4, 1, 13, 0.6, { r: 1.7, D: 11, near: 9, kb: 6, inv: 0.5, po: 50 }],
  ["\u041A\u043E\u043B\u044C\u0446\u043E \u044D\u0445\u0430", "\u0413\u043E\u043B\u043E\u0441 \u0438\u0437 \u043A\u043E\u043B\u043E\u0434\u0446\u0430", "\u041D\u0438\u0437\u043A\u0430\u044F \u043D\u043E\u0442\u0430 \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u043A\u0440\u0443\u0433\u0430\u043C\u0438, \u0440\u0430\u0437 \u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.", "\u0414\u0432\u0435 \u0432\u043E\u043B\u043D\u044B, \u043A\u0430\u0436\u0434\u0430\u044F \u0431\u044C\u0451\u0442 \u0441\u0442\u043E\u044F\u0449\u0438\u0445 \u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u0440\u0451\u0445 \u0448\u0430\u0433\u043E\u0432.", Z, 5, 2, 14, 1.1, { r: 7, r0: 1.8, wind: 0.35, kb: 3, po: 30, st: { slow: 3 } }],
  ["\u041F\u044F\u0442\u044C \u043E\u0442\u0433\u043E\u043B\u043E\u0441\u043A\u043E\u0432", "\u041A\u0443\u043B\u0430\u043A\u0438 \u0441 \u043E\u043F\u043E\u0437\u0434\u0430\u043D\u0438\u0435\u043C", "\u041F\u044F\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u0432 \u043D\u0435\u0431\u043E. \u041D\u0435\u0431\u043E \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0438\u0445 \u0432\u0440\u0430\u0433\u0430\u043C \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u044B.", "", A2, 5.4, 2, 15, 1.05, { r: 2.1, L: 14, wind: 0.3, kb: 3, po: 25, st: { stun: 0.5 } }],
  ["\u0417\u043E\u0432 \u043E\u0442\u0433\u043E\u043B\u043E\u0441\u043A\u043E\u0432", "\u0422\u0440\u0438 \u0432\u044B\u0434\u043E\u0445\u0430", "\u0422\u0440\u0438 \u0432\u044B\u0434\u043E\u0445\u0430 \u0432 \u043A\u0443\u043B\u0430\u043A \u043F\u043E\u0432\u0438\u0441\u0430\u044E\u0442 \u0440\u044F\u0434\u043E\u043C. \u0423\u0434\u0430\u0440 \u2014 \u0438 \u043E\u043D\u0438 \u043B\u0435\u0442\u044F\u0442.", "\u0421\u0430\u043C\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442 \u0446\u0435\u043B\u044C.", A2, 5, 3, 15, 0.8, { r: 0.6, L: 18, wind: 0.3, kb: 4, po: 22 }]
);
M2(
  "b_shade",
  ["\u0412\u0430\u0448\u0430 \u0441\u0432\u044F\u0437\u043A\u0430", "\u041C\u043E\u0451 \u0436\u0435, \u043D\u043E \u0431\u044B\u0441\u0442\u0440\u0435\u0435", "\u0422\u0435\u043D\u044C \u0443\u043A\u0440\u0430\u043B\u0430 \u0432\u0430\u0448\u0443 \u0441\u0432\u044F\u0437\u043A\u0443. \u0412\u044B \u0437\u0430\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0435\u0451 \u043E\u0431\u0440\u0430\u0442\u043D\u043E, \u0432\u0434\u0432\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E.", N, 4.2, 5, 7, 0.85, { r: 2.4, arc: 1.4, near: 1.7, grow: 0.15, kb: 1, po: 10 }],
  ["\u0420\u044B\u0432\u043E\u043A \u0442\u0435\u043D\u0438", "\u0422\u0443\u0434\u0430 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E", "\u0420\u044B\u0432\u043E\u043A, \u0443\u0434\u0430\u0440 \u043B\u043E\u043A\u0442\u0435\u043C \u2014 \u0438 \u0432\u044B \u0441\u043D\u043E\u0432\u0430 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0441\u0442\u043E\u044F\u043B\u0438.", "\u0423\u0441\u043F\u0435\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C \u043F\u043E\u0447\u0442\u0438 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E.", N, 4.8, 1, 11, 0.65, { r: 2.3, D: 9, near: 8, kb: 6, inv: 0.6, crit: 0.3, po: 45 }],
  ["\u0423\u0434\u0430\u0440 \u043F\u043E \u0442\u0435\u043D\u0438", "\u041A\u0443\u043B\u0430\u043A \u0432 \u0441\u0432\u043E\u044E \u0442\u0435\u043D\u044C", "\u0423\u0434\u0430\u0440 \u0432\u043D\u0438\u0437, \u0432 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u0442\u0435\u043D\u044C. \u0412\u0437\u0434\u0440\u0430\u0433\u0438\u0432\u0430\u044E\u0442 \u0447\u0443\u0436\u0438\u0435.", "\u0411\u044C\u0451\u0442 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0440\u044F\u0434\u043E\u043C \u043F\u0440\u044F\u043C\u043E \u0438\u0437-\u043F\u043E\u0434 \u043D\u043E\u0433.", N, 5.2, 1, 13, 0.9, { r: 4.6, wind: 0.35, kb: 1, po: 60, st: { stun: 1.2 } }],
  ["\u0412\u0435\u0435\u0440 \u043B\u0435\u0437\u0432\u0438\u0439", "\u0421\u0442\u043E \u043A\u0443\u043B\u0430\u043A\u043E\u0432", "\u0414\u044E\u0436\u0438\u043D\u0430 \u0443\u0434\u0430\u0440\u043E\u0432 \u0432 \u0432\u043E\u0437\u0434\u0443\u0445 \u0442\u0430\u043A \u0447\u0430\u0441\u0442\u043E, \u0447\u0442\u043E \u043E\u043D\u0438 \u0441\u043B\u0438\u0432\u0430\u044E\u0442\u0441\u044F.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0434\u043E\u043B\u0435\u0442\u0430\u0435\u0442 \u043D\u0430 \u0432\u043E\u0441\u0435\u043C\u044C \u043C\u0435\u0442\u0440\u043E\u0432.", A2, 5.6, 10, 14, 1.25, { r: 8.5, arc: 0.8, dt: 0.09, kb: 1, po: 6 }]
);
M2(
  "b_alpha",
  ["\u0411\u043E\u0440\u043E\u043D\u0430 \u0438\u0437 \u043A\u043E\u0433\u0442\u0435\u0439", "\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0439 \u0442\u0443\u043C\u0430\u043D", "\u0413\u0443\u0431\u0430 \u043F\u0440\u0438\u043A\u0443\u0448\u0435\u043D\u0430, \u0443\u0434\u0430\u0440 \u043F\u043E \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u0440\u0430\u043D\u0435 \u2014 \u0438 \u043E\u0431\u043B\u0430\u043A\u043E \u0431\u0440\u044B\u0437\u0433 \u043F\u0435\u0440\u0435\u0434 \u0441\u043E\u0431\u043E\u0439.", "\u0426\u0435\u043D\u0430: 4% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F. \u0412\u0440\u0430\u0433\u0438 \u043A\u0430\u0448\u043B\u044F\u044E\u0442, \u0441\u043A\u043E\u043B\u044C\u0437\u044F\u0442 \u0438 \u0431\u044C\u044E\u0442 \u0441\u043B\u0430\u0431\u0435\u0435.", K2, 3.6, 5, 10, 0.8, { r: 3.2, L: 2.5, dur: 3, dt: 0.65, cost: 0.04, kb: 0, st: { slow: 3, weak: 4 } }],
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0441\u043B\u0435\u0434", "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u0435\u0440\u0434\u0446\u0430", "\u0421\u0435\u0440\u0434\u0446\u0435 \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442 \u043D\u0430 \u0434\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B. \u0414\u043B\u044F \u0447\u0443\u0442\u044C\u044F \u0437\u0432\u0435\u0440\u044F \u0432\u044B \u0442\u0440\u0443\u043F.", "\u0412\u0440\u0430\u0433\u0438 \u0442\u0435\u0440\u044F\u044E\u0442 \u0432\u0430\u0441. \u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E\u0441\u043B\u0435 \u2014 \u0432\u0441\u0435\u0433\u0434\u0430 \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439.", "#c8d0e8", 0, 0, 18, 0.55, { lost: 3, t: 3, sure: 1 }],
  ["\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u0436\u0430\u0440\u0430", "\u0413\u0438\u043F\u0435\u0440\u0437\u0432\u0443\u043A\u043E\u0432\u043E\u0439 \u0432\u044B\u0434\u043E\u0445", "\u041B\u0451\u0433\u043A\u0438\u0435 \u0442\u044F\u043D\u0443\u0442 \u0432\u043E\u0437\u0434\u0443\u0445 \u0434\u043E \u0431\u043E\u043B\u0438 \u0438 \u0432\u044B\u043F\u043B\u0451\u0432\u044B\u0432\u0430\u044E\u0442 \u0435\u0433\u043E \u043F\u043E\u0434 \u0441\u0442\u0440\u0430\u0448\u043D\u044B\u043C \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435\u043C.", "\u0426\u0435\u043D\u0430: 5% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F, \u043B\u0451\u0433\u043A\u0438\u0435 \u0433\u043E\u0440\u044F\u0442.", A2, 6, 1, 16, 1.35, { r: 10, arc: 0.75, wind: 0.8, kb: 14, cost: 0.05, po: 80, st: { stun: 1.2 } }],
  ["\u0421\u0442\u043E\u043B\u0431\u044B \u043F\u043B\u0430\u043C\u0435\u043D\u0438", "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0431\u0432\u0430\u043B", "\u041A\u0443\u043B\u0430\u043A \u0431\u044C\u0451\u0442 \u0432 \u0437\u0435\u043C\u043B\u044E, \u0438 \u043E\u043D\u0430 \u043F\u0440\u043E\u0432\u0430\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0432\u0440\u0430\u0433\u0430\u043C\u0438.", "\u041F\u0440\u043E\u0432\u0430\u043B\u0438\u0432\u0448\u0438\u0435\u0441\u044F \u043D\u0435 \u043C\u043E\u0433\u0443\u0442 \u0432\u044B\u0431\u0440\u0430\u0442\u044C\u0441\u044F \u0434\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", S2, 5.2, 1, 15, 0.95, { r: 5, wind: 0.35, kb: 0, po: 80, st: { stun: 2 } }]
);
M2(
  "b_cursed",
  ["\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0435 \u043A\u043E\u0433\u0442\u0438", "\u041A\u043E\u0433\u0442\u0438 \u0437\u0430 \u0441\u0432\u043E\u0439 \u0441\u0447\u0451\u0442", "\u0422\u0440\u0438 \u0440\u0432\u0430\u043D\u044B\u0445 \u0443\u0434\u0430\u0440\u0430. \u041F\u0430\u043B\u044C\u0446\u044B \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u044B \u043D\u0430 \u0442\u0430\u043A\u043E\u0435.", "\u0427\u0435\u043C \u043C\u0435\u043D\u044C\u0448\u0435 \u0443 \u0432\u0430\u0441 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 (\u0434\u043E +80%). \u0426\u0435\u043D\u0430: 2%.", K2, 4.3, 3, 7, 0.75, { r: 2.6, arc: 1.5, near: 1.8, low: 0.8, cost: 0.02, kb: 1, po: 15, st: { bleed: 5 } }],
  ["\u041F\u0430\u0434\u0435\u043D\u0438\u0435 \u043B\u0443\u043D\u044B", "\u041F\u0430\u0434\u0435\u043D\u0438\u0435 \u0441 \u043D\u0435\u0431\u0430", "\u041F\u0440\u044B\u0436\u043E\u043A \u0432\u044B\u0448\u0435 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u0438 \u0443\u0434\u0430\u0440 \u0441 \u0432\u044B\u0441\u043E\u0442\u044B.", "\u041D\u0430\u0432\u0435\u0440\u0445\u0443 \u0432\u0430\u0441 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u044C.", S2, 6, 1, 16, 1.35, { r: 6, D: 5, near: 7, wind: 0.95, kb: 9, inv: 1.1, po: 90, st: { stun: 1.3 } }],
  ["\u0420\u0443\u043D\u044B \u0440\u0430\u0441\u043F\u0430\u0434\u0430", "\u0420\u0430\u0441\u043F\u0430\u0434", "\u0416\u0435\u043B\u0443\u0434\u043E\u0447\u043D\u044B\u0439 \u0441\u043E\u043A \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u043A\u0440\u043E\u0432\u044C, \u0438 \u043A\u043E\u0436\u0430 \u0436\u0436\u0451\u0442 \u0432\u0441\u0451, \u0447\u0435\u0433\u043E \u043A\u043E\u0441\u043D\u0451\u0442\u0441\u044F.", "\u0426\u0435\u043D\u0430: 9% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F. \u0428\u0435\u0441\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u043B\u043E\u0442\u044C \u0432\u0440\u0430\u0433\u043E\u0432 \u0442\u0430\u0435\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u0430\u043C\u0438.", Y2, 7.2, 10, 20, 0.8, { r: 3, dur: 6, dt: 0.6, cost: 0.09, kb: 0, st: { poison: 4, slow: 2 } }],
  ["\u041A\u043E\u043B\u044C\u0446\u043E \u0432\u043E\u044F", "\u0412\u043E\u043B\u0447\u044C\u044F \u044F\u043C\u0430", "\u0423\u0434\u0430\u0440 \u2014 \u0438 \u0437\u0435\u043C\u043B\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0440\u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u043A\u043E\u043B\u044C\u0446\u043E\u043C. \u0412\u044B \u0441\u0442\u043E\u0438\u0442\u0435 \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u0435.", "\u0414\u0435\u0440\u0436\u0438\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0432 \u043A\u043E\u043B\u044C\u0446\u0435.", S2, 5.6, 1, 16, 1, { r: 8.6, r0: 1.8, wind: 0.36, kb: 0, po: 60, st: { root: 2.6 } }],
  ["\u0417\u043E\u0432 \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0445", "\u041F\u0440\u0430\u0432\u0430\u044F \u0438 \u043B\u0435\u0432\u0430\u044F", "\u0420\u0443\u043A\u0438 \u0434\u0435\u0440\u0443\u0442\u0441\u044F \u0441\u0430\u043C\u0438 \u043F\u043E \u0441\u0435\u0431\u0435, \u043A\u0430\u0436\u0434\u0430\u044F \u0441\u043E \u0441\u0432\u043E\u0438\u043C \u0432\u0440\u0430\u0433\u043E\u043C.", "\u0412\u043E\u0441\u0435\u043C\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u0432\u043E\u043A\u0440\u0443\u0433, \u043F\u043E\u043A\u0430 \u0432\u044B \u0438\u0434\u0451\u0442\u0435.", B, 6, 5, 17, 1.7, { r: 3, dt: 0.2, kb: 2, po: 12 }]
);
M2(
  "b_demon",
  ["\u0412\u0437\u043C\u0430\u0445 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", "\u0420\u0430\u0441\u043A\u0430\u043B\u0451\u043D\u043D\u0430\u044F \u0434\u0443\u0433\u0430", "\u041A\u0443\u043B\u0430\u043A \u0438\u0434\u0451\u0442 \u043F\u043E \u0434\u0443\u0433\u0435 \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E, \u0447\u0442\u043E \u0432\u043E\u0437\u0434\u0443\u0445 \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F.", "\u041F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442.", F2, 4.4, 1, 7, 0.7, { r: 4, arc: 2.5, near: 2.4, wind: 0.29, kb: 6, po: 45, st: { burn: 5 } }],
  ["\u041A\u0430\u0440\u0430 \u0437\u0430 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435", "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u043A\u0440\u043E\u0432\u044C\u044E", "\u0412\u044B \u043F\u043B\u0430\u0442\u0438\u0442\u0435 \u0441\u0430\u043C\u0438, \u0431\u0435\u0437 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430. \u0418 \u0431\u044C\u0451\u0442\u0435 \u0437\u0430 \u0434\u0432\u043E\u0438\u0445.", "\u0426\u0435\u043D\u0430: 10% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F. \u0421\u0430\u043C\u044B\u0439 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u0432\u043E\u043A\u0440\u0443\u0433.", K2, 8, 1, 20, 1.1, { r: 6.4, wind: 0.5, cost: 0.1, kb: 9, po: 110, st: { stun: 1.4 } }],
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430", "\u0420\u0430\u0441\u043A\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u043A\u043E\u0440\u0438\u0434\u043E\u0440", "\u0423\u0434\u0430\u0440 \u0432 \u043F\u0443\u0441\u0442\u043E\u0442\u0443: \u0432\u043E\u0437\u0434\u0443\u0445 \u043F\u0435\u0440\u0435\u0434 \u043A\u0443\u043B\u0430\u043A\u043E\u043C \u0441\u0433\u043E\u0440\u0430\u0435\u0442 \u043D\u0430 \u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432.", "\u0417\u0435\u043C\u043B\u044F \u0435\u0449\u0451 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0433\u043E\u0440\u0438\u0442.", F2, 6.4, 5, 16, 0.85, { r: 1.7, L: 15, wind: 0.34, dur: 3, dt: 0.8, kb: 3, po: 25, st: { burn: 4 } }],
  ["\u0421\u0435\u043C\u044C \u043F\u0435\u0447\u0430\u0442\u0435\u0439", "\u0421\u0435\u043C\u044C \u043A\u043E\u0441\u0442\u044F\u0448\u0435\u043A", "\u0421\u0435\u043C\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u0432 \u0437\u0435\u043C\u043B\u044E \u0437\u0430 \u043E\u0434\u043D\u0443 \u0441\u0435\u043A\u0443\u043D\u0434\u0443.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437 \u0437\u0435\u043C\u043B\u0438 \u043F\u043E\u0434 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u043C \u0432\u0440\u0430\u0433\u043E\u043C.", F2, 6, 3, 16, 1.4, { r: 2.2, L: 14, dt: 0.13, wind: 0.3, kb: 2, po: 20, st: { burn: 3 } }],
  ["\u041A\u043E\u043B\u044C\u0446\u043E \u043F\u0435\u0447\u0438", "\u0422\u0443\u0434\u0430 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E, \u0436\u0430\u0440\u043E\u043C", "\u0422\u043E\u043F\u043E\u0442 \u0433\u043E\u043D\u0438\u0442 \u0433\u043E\u0440\u044F\u0447\u0443\u044E \u0432\u043E\u043B\u043D\u0443 \u043E\u0442 \u0432\u0430\u0441, \u0432\u0434\u043E\u0445 \u0442\u044F\u043D\u0435\u0442 \u0435\u0451 \u043D\u0430\u0437\u0430\u0434.", "\u0411\u044C\u0451\u0442 \u0434\u0432\u0430\u0436\u0434\u044B; \u043D\u0430 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u043C \u043F\u0443\u0442\u0438 \u0441\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432.", F2, 5.6, 2, 16, 1.25, { r: 8.8, wind: 0.32, kb: 4, pullR: 9, po: 40, st: { burn: 3 } }],
  ["\u041F\u0440\u0438\u0437\u044B\u0432 \u0431\u0435\u0441\u043E\u0432", "\u0427\u0451\u0440\u0442\u043E\u0432\u0430 \u0440\u0438\u043A\u043E\u0448\u0435\u0442\u043A\u0430", "\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u0430\u043C\u0435\u0448\u043A\u0430 \u0441 \u043F\u0430\u043B\u044C\u0446\u0435\u0432 \u043F\u0440\u044B\u0433\u0430\u044E\u0442 \u043E\u0442 \u0432\u0440\u0430\u0433\u0430 \u043A \u0432\u0440\u0430\u0433\u0443.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043E\u0442\u0441\u043A\u0430\u043A\u0438\u0432\u0430\u0435\u0442 \u0434\u043E \u043F\u044F\u0442\u0438 \u0440\u0430\u0437.", S2, 6, 6, 17, 0.7, { r: 0.5, L: 26, wind: 0.22, kb: 1, po: 12 }]
);
M2(
  "b_akio",
  ["\u0423\u0434\u0430\u0440 \u0431\u0438\u0442\u043E\u0439", "\u0425\u043E\u0443\u043C-\u0440\u0430\u043D", "\u041F\u0440\u0435\u0434\u043F\u043B\u0435\u0447\u044C\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u0431\u0438\u0442\u044B, \u043A\u043E\u0440\u043F\u0443\u0441 \u0441\u043A\u0440\u0443\u0447\u0435\u043D \u0434\u043E \u0445\u0440\u0443\u0441\u0442\u0430.", "\u0412\u0440\u0430\u0433 \u0443\u043B\u0435\u0442\u0430\u0435\u0442 \u0437\u0430 \u043A\u0440\u0430\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438.", B, 4.4, 1, 7, 0.75, { r: 2.6, arc: 1.7, near: 1.8, wind: 0.35, kb: 26, po: 80 }],
  ["\u041C\u043E\u043B\u043D\u0438\u0435\u043D\u043E\u0441\u043D\u044B\u0439 \u0431\u0440\u043E\u0441\u043E\u043A", "\u0411\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C", "\u0422\u0435\u043B\u043E \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0447\u0443\u0436\u0443\u044E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C. \u0411\u0435\u043B\u044B\u0439 \u043F\u0430\u0440 \u2014 \u0438 \u043C\u0438\u0440 \u043F\u043E\u0447\u0442\u0438 \u0441\u0442\u043E\u0438\u0442.", "\u0428\u0435\u0441\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u0432\u0440\u0430\u0433\u0438 \u0437\u0430\u043C\u0435\u0440\u043B\u0438, \u0432\u044B \u043D\u0430 60% \u0431\u044B\u0441\u0442\u0440\u0435\u0435.", "#ffffff", 0, 0, 38, 0.4, { r: 14, buff: { spd: 0.6, dmg: 0.15, crit: 0.15 }, halt: 6, t: 6 }],
  ["\u041A\u0440\u0443\u0433\u043E\u0432\u043E\u0439 \u0443\u0434\u0430\u0440 \u0431\u0438\u0442\u043E\u0439", "\u041A\u0440\u0443\u0433 \u043F\u043E \u0431\u0430\u0437\u0430\u043C", "\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u0440\u0443\u0433 \u0431\u0435\u0433\u043E\u043C \u0432\u043E\u043A\u0440\u0443\u0433 \u0432\u0440\u0430\u0433\u0430, \u0443\u0434\u0430\u0440 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0431\u0430\u0437\u0435.", "\u0421\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0432 \u0446\u0435\u043D\u0442\u0440 \u043F\u043E\u043B\u044F.", B, 5, 4, 12, 1, { r: 2.4, L: 6, near: 4, kb: 0, inv: 0.9, po: 22 }]
);
M2(
  "b_chakan",
  ["\u0423\u043A\u043E\u043B \u0448\u0435\u0441\u0442\u043E\u043C", "\u0423\u0434\u0430\u0440 \u0441 \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u044E\u0439\u043C\u0430", "\u041A\u0443\u043B\u0430\u043A \u043F\u043E\u0447\u0442\u0438 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u0433\u0440\u0443\u0434\u0438. \u0414\u0430\u043B\u044C\u0448\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B \u043F\u043E\u0434 \u043D\u043E\u0433\u0430\u043C\u0438.", "\u041F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043D\u0430\u0441\u043A\u0432\u043E\u0437\u044C \u0438 \u0434\u043E\u0441\u0442\u0430\u0451\u0442 \u0434\u0430\u043B\u044C\u0448\u0435 \u0448\u0435\u0441\u0442\u0430.", A2, 4.4, 1, 7, 0.75, { r: 0.9, L: 5, near: 1.7, wind: 0.4, kb: 13, pen: 1, po: 70, st: { stun: 0.8 } }],
  ["\u041A\u0440\u0443\u0433 \u0448\u0435\u0441\u0442\u043E\u043C", "\u041D\u043E\u0433\u0430\u043C\u0438 \u043F\u043E \u043A\u0440\u0443\u0433\u0443", "\u0420\u0443\u043A\u0438 \u0432 \u0437\u0435\u043C\u043B\u044E, \u043D\u043E\u0433\u0438 \u0432\u0438\u043D\u0442\u043E\u043C.", "\u0427\u0435\u0442\u044B\u0440\u0435 \u043E\u0431\u043E\u0440\u043E\u0442\u0430, \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443.", B, 5, 4, 12, 1, { r: 3.9, dt: 0.22, kb: 3, po: 28 }],
  ["\u0412\u0435\u0442\u0435\u0440 \u043C\u043E\u043D\u0430\u0445\u0430", "\u041C\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u043B\u0430\u0434\u043E\u043D\u0435\u0439", "\u041B\u0430\u0434\u043E\u043D\u0438 \u043F\u043E \u043A\u0440\u0443\u0433\u0443 \u0433\u043E\u043D\u044F\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043E\u0431\u043E\u0439 \u0441\u0442\u0435\u043D\u0443 \u0432\u0435\u0442\u0440\u0430.", "\u041F\u043E\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u0435, \u0432\u0435\u0441\u044C \u0443\u0440\u043E\u043D \u0441\u043F\u0435\u0440\u0435\u0434\u0438 \u0433\u0430\u0441\u0438\u0442\u0441\u044F \u043D\u0430 70%.", A2, 4.4, 6, 13, 1.3, { r: 6.8, arc: 1.2, dt: 0.19, kb: 5, po: 10, buff: { def: 0.7 }, t: 1.4 }]
);
M2(
  "b_enar",
  ["\u0421\u0442\u0440\u0435\u043B\u0430", "\u041B\u0443\u043A \u0431\u0435\u0437 \u043B\u0443\u043A\u0430", "\u041B\u0435\u0432\u0430\u044F \u0440\u0443\u043A\u0430 \u0432\u043F\u0435\u0440\u0451\u0434, \u043F\u0440\u0430\u0432\u0430\u044F \u0442\u044F\u043D\u0435\u0442 \u043F\u0443\u0441\u0442\u043E\u0442\u0443. \u0412\u043E\u0437\u0434\u0443\u0445 \u0441\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0442\u0440\u0435\u043B\u043E\u0439.", "\u0427\u0435\u043C \u0434\u0430\u043B\u044C\u0448\u0435 \u0432\u0440\u0430\u0433, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435.", A2, 3.6, 1, 6, 0.7, { r: 0.5, L: 21, wind: 0.44, kb: 5, far: 0.06, crit: 0.2, po: 30 }],
  ["\u0414\u043E\u0436\u0434\u044C \u0441\u0442\u0440\u0435\u043B", "\u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0439 \u0448\u043A\u0432\u0430\u043B", "\u041F\u0440\u044B\u0436\u043E\u043A \u0432 \u043D\u0435\u0431\u043E, \u0438 \u043F\u0430\u043B\u044C\u0446\u044B \u0449\u0451\u043B\u043A\u0430\u044E\u0442, \u043A\u0430\u043A \u043F\u0443\u043B\u0435\u043C\u0451\u0442.", "\u0414\u0432\u0430 \u0434\u0435\u0441\u044F\u0442\u043A\u0430 \u0441\u0433\u0443\u0441\u0442\u043A\u043E\u0432 \u0441\u0432\u0435\u0440\u0445\u0443.", A2, 6.6, 20, 18, 2.2, { r: 0.5, L: 18, kb: 1, inv: 2.2, po: 3 }],
  ["\u0412\u0435\u0435\u0440 \u0441\u0442\u0440\u0435\u043B", "\u041F\u044F\u0442\u044C \u0449\u0435\u043B\u0447\u043A\u043E\u0432", "\u041F\u044F\u0442\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u0432, \u043F\u044F\u0442\u044C \u0441\u0433\u0443\u0441\u0442\u043A\u043E\u0432, \u043E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445.", "\u0412 \u0443\u043F\u043E\u0440 \u043F\u043E\u043F\u0430\u0434\u0430\u044E\u0442 \u0432\u0441\u0435 \u043F\u044F\u0442\u044C.", A2, 4.6, 5, 11, 0.55, { r: 0.45, L: 12.5, wind: 0.19, kb: 3, po: 14 }]
);
M2(
  "b_kali",
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434", "\u0422\u0440\u0435\u043D\u0438\u0435", "\u041B\u0430\u0434\u043E\u043D\u0438 \u0442\u0440\u0443\u0442\u0441\u044F \u0434\u043E \u0438\u0441\u043A\u0440 \u0438 \u0431\u0440\u043E\u0441\u0430\u044E\u0442 \u0436\u0430\u0440 \u0432\u043F\u0435\u0440\u0451\u0434.", "\u041B\u043E\u043F\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0438, \u043F\u043E\u0434\u0436\u0438\u0433\u0430\u044F \u0432\u0441\u0435\u0445 \u0440\u044F\u0434\u043E\u043C.", F2, 3.8, 1, 6.5, 0.75, { r: 2.2, L: 14, wind: 0.42, kb: 3, st: { burn: 5 } }],
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F", "\u0421\u043F\u0438\u0447\u043A\u0430", "\u041F\u043E\u0434\u043E\u0448\u0432\u0430 \u0447\u0438\u0440\u043A\u0430\u0435\u0442 \u043F\u043E \u0437\u0435\u043C\u043B\u0435, \u0438 \u0442\u0430 \u0432\u0441\u043F\u044B\u0445\u0438\u0432\u0430\u0435\u0442.", "\u0414\u043E\u0440\u043E\u0436\u043A\u0430 \u043E\u0433\u043D\u044F \u0433\u043E\u0440\u0438\u0442 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", F2, 5.4, 5, 13, 0.6, { r: 1.5, L: 13.5, wind: 0.22, dur: 3, dt: 0.75, kb: 1, st: { burn: 4 } }],
  ["\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430", "\u041A\u043E\u043B\u044C\u0446\u043E \u0436\u0430\u0440\u0430", "\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435, \u043F\u043E\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445 \u0432\u043E\u043A\u0440\u0443\u0433 \u043D\u0435 \u0440\u0430\u0441\u043A\u0430\u043B\u0438\u0442\u0441\u044F.", "\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u0432\u0438\u0445\u0440\u044C \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u043F\u043E\u0434\u043E\u0448\u0451\u043B.", F2, 5.2, 5, 14, 1.15, { r: 4.5, dt: 0.2, kb: 6, po: 12, st: { burn: 3 } }]
);
M2(
  "b_padal",
  ["\u041A\u043E\u0441\u0442\u043E\u043B\u043E\u043C", "\u041A\u043E\u0441\u0442\u043E\u043B\u043E\u043C", "\u041A\u0443\u043B\u0430\u043A \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u043A\u043E\u0441\u0442\u044C \u043F\u043E\u0434 \u043B\u044E\u0431\u043E\u0439 \u0431\u0440\u043E\u043D\u0451\u0439.", "\u0412\u0441\u0435\u0433\u0434\u0430 \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0443\u0434\u0430\u0440.", B, 3.4, 1, 9, 0.75, { r: 2.9, arc: 1.7, near: 1.8, wind: 0.33, kb: 9, crit: 1, pen: 1, po: 80 }],
  ["\u0420\u044B\u0432\u043E\u043A \u043F\u0430\u0434\u0430\u043B\u044C\u0449\u0438\u043A\u0430", "\u0425\u0432\u0430\u0442\u0430\u0439 \u0438 \u0432\u043E\u043B\u043E\u043A\u0438", "\u0420\u044B\u0432\u043E\u043A, \u0437\u0430\u0445\u0432\u0430\u0442 \u0437\u0430 \u0448\u0438\u0432\u043E\u0440\u043E\u0442 \u2014 \u0438 \u043B\u0438\u0446\u043E\u043C \u043F\u043E \u0437\u0435\u043C\u043B\u0435.", "\u0422\u0430\u0449\u0438\u0442 \u0432\u0441\u0435\u0445, \u043A\u043E\u0433\u043E \u0437\u0430\u0446\u0435\u043F\u0438\u043B.", K2, 5.2, 4, 13, 0.95, { r: 2, D: 11, near: 7, kb: 0, pullR: 3, inv: 0.7, po: 25, st: { stun: 0.6 } }],
  ["\u041C\u043E\u0433\u0438\u043B\u044C\u043D\u044B\u0439 \u043A\u0440\u0443\u0433", "\u041C\u043E\u0433\u0438\u043B\u044C\u043D\u0430\u044F \u043F\u043B\u0438\u0442\u0430", "\u041B\u0430\u0434\u043E\u043D\u0438 \u0434\u0430\u0432\u044F\u0442 \u0432\u043D\u0438\u0437, \u0438 \u0432\u043E\u0437\u0434\u0443\u0445 \u043F\u0440\u0438\u0436\u0438\u043C\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u043A \u0437\u0435\u043C\u043B\u0435.", "\u041F\u043E\u043B\u0437\u0430\u044E\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435 \u0438 \u0441\u043B\u0430\u0431\u0435\u044E\u0442.", S2, 5.2, 3, 14, 1.05, { r: 5.6, dt: 0.22, wind: 0.32, kb: 0, po: 30, st: { slow: 5, weak: 5 } }],
  ["\u0413\u043D\u0438\u0435\u043D\u0438\u0435", "\u0413\u043D\u0438\u043B\u044B\u0435 \u043A\u043E\u0441\u0442\u044F\u0448\u043A\u0438", "\u041F\u044F\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u044B\u0445 \u0443\u0434\u0430\u0440\u043E\u0432 \u043F\u043E \u043F\u044F\u0442\u0435\u0440\u044B\u043C, \u0438 \u0432 \u043A\u0430\u0436\u0434\u043E\u043C \u2014 \u0447\u0443\u0436\u0430\u044F \u0437\u0430\u0440\u0430\u0437\u0430.", "\u0414\u043E\u043B\u0433\u0438\u0439 \u044F\u0434.", Y2, 4.8, 2, 14, 1, { r: 2.6, L: 10, dt: 0.16, kb: 1, po: 18, st: { poison: 8 } }]
);
M2(
  "b_two",
  ["\u0414\u0432\u0443\u043B\u0438\u043A\u0438\u0439 \u0443\u0434\u0430\u0440", "\u0414\u0432\u0435 \u0440\u0443\u043A\u0438, \u0434\u0432\u0430 \u043B\u0438\u0446\u0430", "\u041B\u0435\u0432\u0430\u044F \u0437\u0430\u0431\u0438\u0440\u0430\u0435\u0442, \u043F\u0440\u0430\u0432\u0430\u044F \u0431\u044C\u0451\u0442.", "40% \u0443\u0440\u043E\u043D\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u0435\u043C.", N, 4.4, 2, 7, 0.65, { r: 2.6, arc: 1.4, near: 1.8, leech: 0.4, kb: 4, po: 25 }],
  ["\u0422\u0438\u0448\u0438\u043D\u0430", "\u0422\u043E\u0447\u043A\u0430 \u0442\u0438\u0448\u0438\u043D\u044B", "\u0423\u0434\u0430\u0440, \u043F\u043E\u0441\u043B\u0435 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043F\u0440\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0437\u0432\u0443\u043A. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0441\u0435\u0445 \u0442\u044F\u043D\u0435\u0442 \u043A \u043A\u0443\u043B\u0430\u043A\u0443, \u043F\u043E\u0442\u043E\u043C \u0440\u0430\u0437\u043D\u043E\u0441\u0438\u0442.", "", "#ffffff", 3, 2, 18, 1.35, { r: 6.8, wind: 0.4, mul2: 5, kb: 12, pullR: 7, po: 60, st: { stun: 1 } }],
  ["\u0412\u043E\u0441\u0435\u043C\u044C \u0437\u0435\u0440\u043A\u0430\u043B", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0438\u043B\u0443\u044D\u0442\u043E\u0432", "\u0412\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u0435 \u043C\u0438\u043C\u043E \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E, \u0447\u0442\u043E \u043E\u0441\u0442\u0430\u0451\u0442\u0435\u0441\u044C \u0440\u044F\u0434\u043E\u043C \u0441 \u043A\u0430\u0436\u0434\u044B\u043C.", "\u0412\u0441\u0435 \u0441\u0438\u043B\u0443\u044D\u0442\u044B \u0431\u044C\u044E\u0442 \u0440\u0430\u0437\u043E\u043C.", N, 6.4, 3, 18, 1.2, { r: 2.3, L: 12, kb: 3, inv: 1.2, po: 30, st: { stun: 0.7 } }],
  ["\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442", "\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442", "\u0420\u0443\u043A\u0438 \u0440\u0430\u0437\u043E\u043C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u2014 \u0438 \u0442\u043E\u043D\u043A\u0430\u044F \u0447\u0435\u0440\u0442\u0430 \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0434\u043E \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u0440\u0430\u044F.", "\u041D\u0435 \u0437\u0430\u0434\u0435\u0432\u0430\u0435\u0442 \u0442\u0435\u0445, \u043A\u0442\u043E \u0441\u043E\u0432\u0441\u0435\u043C \u0440\u044F\u0434\u043E\u043C.", A2, 6, 1, 17, 0.8, { r: 9.8, r0: 1.8, wind: 0.26, kb: 8, po: 60, st: { bleed: 6 } }],
  ["\u041B\u0443\u0447 \u0441\u0443\u0434\u044C\u0431\u044B", "\u041F\u0440\u044F\u043C\u0430\u044F", "\u041E\u0434\u0438\u043D \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u044F\u043C\u043E\u0439. \u0428\u0435\u0441\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u0435\u0442\u0440\u043E\u0432 \u0442\u0438\u0448\u0438\u043D\u044B \u043F\u0435\u0440\u0435\u0434 \u043A\u0443\u043B\u0430\u043A\u043E\u043C.", "\u0420\u0443\u043A\u0430 \u043D\u0435\u043C\u0435\u0435\u0442: \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0432\u044B \u0431\u044C\u0451\u0442\u0435 \u043D\u0430 20% \u0441\u043B\u0430\u0431\u0435\u0435.", "#ffffff", 8, 1, 18, 0.8, { r: 1.3, L: 15.5, wind: 0.32, kb: 18, pen: 1, po: 110, buff: { dmg: -0.2 }, t: 4, lag: 0.5 }],
  ["\u0425\u043E\u0440 \u043E\u0442\u0433\u043E\u043B\u043E\u0441\u043A\u043E\u0432", "\u041F\u044F\u0442\u0435\u0440\u043E \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439", "\u041F\u044F\u0442\u044C \u0432\u0430\u0448\u0438\u0445 \u043E\u0442\u0433\u043E\u043B\u043E\u0441\u043A\u043E\u0432 \u0432\u0441\u0442\u0430\u044E\u0442 \u0440\u044F\u0434\u043E\u043C \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u044E\u0442 \u043A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440.", "\u0421\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u0443\u0440\u043E\u043D +30%, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u0442\u0430 \u0436\u0435.", N, 0, 0, 24, 0.7, { buff: { dmg: 0.3, crit: 0.1 }, t: 7 }]
);
M2(
  "crab",
  ["\u041A\u043B\u0435\u0448\u043D\u044F", "\u0429\u0438\u043F\u043E\u043A \u043A\u043B\u0435\u0449\u0430\u043C\u0438", "\u0414\u0432\u0430 \u043F\u0430\u043B\u044C\u0446\u0430 \u0441\u043C\u044B\u043A\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0441\u0430\u043C\u043E\u043C \u0431\u043E\u043B\u044C\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435 \u0438 \u043D\u0435 \u0440\u0430\u0437\u0436\u0438\u043C\u0430\u044E\u0442\u0441\u044F.", "\u0414\u0435\u0440\u0436\u0438\u0442 \u0432\u0440\u0430\u0433\u0430 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.", K2, 2.9, 1, 5, 0.55, { r: 2.3, arc: 1.1, near: 1.7, wind: 0.2, kb: 0, po: 24, st: { root: 1.2, bleed: 3 } }],
  ["\u0411\u043E\u043A\u043E\u043C", "\u0411\u043E\u043A\u043E\u043C, \u043F\u043E-\u043A\u0440\u0430\u0431\u044C\u0438", "\u041F\u0440\u0438\u0441\u0442\u0430\u0432\u043D\u044B\u043C \u0448\u0430\u0433\u043E\u043C \u043C\u0438\u043C\u043E \u0432\u0440\u0430\u0433\u0430, \u043B\u043E\u043A\u043E\u0442\u044C \u0432\u043F\u0435\u0440\u0435\u0434\u0438.", "\u041F\u043E\u043A\u0430 \u0431\u0435\u0436\u0438\u0442\u0435 \u0431\u043E\u043A\u043E\u043C, \u0443\u0434\u0430\u0440\u044B \u0441\u043A\u043E\u043B\u044C\u0437\u044F\u0442 \u043C\u0438\u043C\u043E.", B, 3.5, 1, 8, 0.55, { r: 1.8, D: 5, near: 4.5, kb: 6, inv: 0.45, po: 34 }]
);
M2("ecrab", "crab_0", ["\u041F\u0443\u0437\u044B\u0440\u0438", "\u041C\u044B\u043B\u044C\u043D\u044B\u0439 \u0432\u044B\u0434\u043E\u0445", "\u041F\u043E\u043B\u043D\u044B\u0439 \u0440\u043E\u0442 \u0441\u043B\u044E\u043D\u044B, \u0434\u043E\u043B\u0433\u0438\u0439 \u0432\u044B\u0434\u043E\u0445, \u0438 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0432\u0441\u0451 \u0432 \u0441\u043A\u043E\u043B\u044C\u0437\u043A\u043E\u0439 \u043F\u0435\u043D\u0435.", "\u0412\u0440\u0430\u0433\u0438 \u0441\u043A\u043E\u043B\u044C\u0437\u044F\u0442 \u0438 \u0431\u044C\u044E\u0442 \u0432\u043F\u043E\u043B\u0441\u0438\u043B\u044B.", W, 3.2, 4, 9, 0.8, { r: 5.6, arc: 1.2, dt: 0.13, wind: 0.2, kb: 1, po: 8, st: { slow: 4, weak: 4 } }]);
M2(
  "jelly",
  ["\u041E\u0436\u043E\u0433 \u0449\u0443\u043F\u0430\u043B\u044C\u0446\u0435\u043C", "\u0416\u0430\u043B\u044F\u0449\u0430\u044F \u043B\u0430\u0434\u043E\u043D\u044C", "\u041B\u0430\u0434\u043E\u043D\u044C \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u0435\u0434\u0432\u0430-\u0435\u0434\u0432\u0430. \u0411\u043E\u043B\u044C\u043D\u043E \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0442\u043E\u043C.", "\u0412\u0440\u0430\u0433 \u0432\u0437\u0434\u0440\u0430\u0433\u0438\u0432\u0430\u0435\u0442 \u0438 \u0440\u043E\u043D\u044F\u0435\u0442 \u043F\u0440\u0438\u0451\u043C.", N, 2.7, 1, 5, 0.45, { r: 2.4, arc: 1.3, near: 1.8, wind: 0.16, kb: 0, st: { stun: 0.6, poison: 4 } }],
  ["\u0420\u0430\u0437\u0440\u044F\u0434", "\u0421\u0442\u0430\u0442\u0438\u043A\u0430", "\u041F\u043E\u0434\u043E\u0448\u0432\u044B \u0442\u0440\u0443\u0442\u0441\u044F \u043E \u0437\u0435\u043C\u043B\u044E, \u0432\u043E\u043B\u043E\u0441\u044B \u0432\u0441\u0442\u0430\u044E\u0442 \u0434\u044B\u0431\u043E\u043C, \u0438 \u0432\u0441\u0451 \u044D\u0442\u043E \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u0445\u043B\u043E\u043F\u043E\u043A.", "\u0418\u0441\u043A\u0440\u0430 \u043F\u0440\u044B\u0433\u0430\u0435\u0442 \u043D\u0430 \u0432\u0441\u0435\u0445 \u0440\u044F\u0434\u043E\u043C.", "#c8d8ff", 3.4, 1, 9, 0.8, { r: 3.6, wind: 0.42, kb: 3, po: 30, st: { stun: 0.9 } }]
);
M2(
  "pirate",
  ["\u0421\u0430\u0431\u043B\u044F", "\u0421\u0430\u0431\u043B\u044F \u0431\u0435\u0437 \u0441\u0430\u0431\u043B\u0438", "\u041F\u0440\u0435\u0434\u043F\u043B\u0435\u0447\u044C\u0435 \u0440\u0435\u0436\u0435\u0442 \u0432\u043E\u0437\u0434\u0443\u0445 \u043D\u0430\u0438\u0441\u043A\u043E\u0441\u044C: \u0442\u0443\u0434\u0430 \u0438 \u0441\u0440\u0430\u0437\u0443 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.", "", A2, 2.9, 2, 5, 0.55, { r: 2.8, arc: 1.9, near: 2, wind: 0.17, kb: 2, po: 18, st: { bleed: 3 } }],
  ["\u041F\u0435\u0441\u043E\u043A \u0432 \u0433\u043B\u0430\u0437\u0430", "\u0413\u043E\u0440\u0441\u0442\u044C \u043F\u0435\u0441\u043A\u0430", "\u041D\u043E\u0441\u043E\u043A \u043F\u043E\u0434\u0434\u0435\u0432\u0430\u0435\u0442 \u0437\u0435\u043C\u043B\u044E, \u043B\u0430\u0434\u043E\u043D\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0435\u0451 \u0432 \u0433\u043B\u0430\u0437\u0430.", "\u0421\u043B\u0435\u043F\u044B\u0435 \u0432\u0440\u0430\u0433\u0438 \u043D\u0435 \u043F\u043E\u043C\u043D\u044F\u0442 \u0441\u0432\u043E\u0438\u0445 \u043F\u0440\u0438\u0451\u043C\u043E\u0432.", S2, 2.2, 1, 9, 0.5, { r: 4.8, arc: 1.2, wind: 0.18, kb: 1, st: { mute: 3, weak: 4 } }]
);
M2("pirateA", ["\u0412\u044B\u0441\u0442\u0440\u0435\u043B", "\u041F\u0440\u043E\u0431\u043A\u0430 \u043E\u0442 \u0431\u0443\u0442\u044B\u043B\u043A\u0438", "\u0412\u043E\u0437\u0434\u0443\u0445 \u043A\u043E\u043F\u0438\u0442\u0441\u044F \u0437\u0430 \u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0445\u043B\u043E\u043F\u043D\u0435\u0442.", "\u0425\u043B\u043E\u043F\u043E\u043A \u043E\u0433\u043B\u0443\u0448\u0430\u0435\u0442.", A2, 3, 1, 5.5, 0.5, { r: 0.5, L: 17, wind: 0.3, kb: 7, po: 34, st: { stun: 0.5 } }]);
M2(
  "pirateB",
  ["\u042F\u043A\u043E\u0440\u044C", "\u042F\u043A\u043E\u0440\u044C", "\u041E\u0431\u0435 \u0440\u0443\u043A\u0438 \u0442\u044F\u043D\u0443\u0442\u0441\u044F \u0437\u0430 \u0441\u043F\u0438\u043D\u0443, \u0431\u0443\u0434\u0442\u043E \u0442\u0430\u043C \u0446\u0435\u043F\u044C, \u0438 \u043E\u0431\u0440\u0443\u0448\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0434\u0443\u0433\u043E\u0439.", "\u0427\u0435\u043C \u0431\u043B\u0438\u0436\u0435 \u0432\u0440\u0430\u0433, \u0442\u0435\u043C \u0433\u043B\u0443\u0431\u0436\u0435 \u0432 \u0437\u0435\u043C\u043B\u044E.", S2, 3.6, 1, 7, 0.8, { r: 3.2, arc: 1.8, near: 2, wind: 0.36, kb: 2, po: 80, st: { stun: 0.7 } }],
  ["\u0411\u0440\u043E\u0441\u043E\u043A \u044F\u043A\u043E\u0440\u044F", "\u041D\u0430 \u043A\u0440\u044E\u0447\u043E\u043A", "\u0420\u0443\u043A\u0430 \u0432\u044B\u043B\u0435\u0442\u0430\u0435\u0442, \u043F\u0430\u043B\u044C\u0446\u044B \u0446\u0435\u043F\u043B\u044F\u044E\u0442 \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A, \u0438 \u0432\u0440\u0430\u0433\u0430 \u0432\u0435\u0437\u0451\u0442 \u043A \u0432\u0430\u043C.", "\u0422\u0430\u0449\u0438\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043F\u0443\u0442\u0438.", B, 3.6, 1, 10, 0.7, { r: 1.2, L: 9, wind: 0.2, kb: 0, pullR: 9, po: 40, st: { stun: 0.7 } }]
);
M2(
  "iwolf",
  ["\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0443\u043A\u0443\u0441", "\u041C\u043E\u0440\u043E\u0437\u043D\u0430\u044F \u0445\u0432\u0430\u0442\u043A\u0430", "\u041F\u0430\u043B\u044C\u0446\u044B \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0435, \u043A\u0430\u043A \u0436\u0435\u043B\u0435\u0437\u043E \u0437\u0438\u043C\u043E\u0439. \u0425\u0432\u0430\u0442\u043A\u0430 \u043D\u0435 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0442\u0435\u043F\u043B\u043E.", "\u0412\u0440\u0430\u0433 \u0437\u0430\u043C\u0435\u0440\u0437\u0430\u0435\u0442 \u043D\u0430 \u0445\u043E\u0434\u0443.", "#b8ecff", 2.9, 1, 5, 0.55, { r: 2.5, arc: 1.2, near: 1.8, wind: 0.18, kb: 0, st: { slow: 5, bleed: 3 } }],
  ["\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u0432\u044C\u044E\u0433\u0438", "\u0412\u044B\u0434\u043E\u0445 \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u043E", "\u041B\u0451\u0433\u043A\u0438\u0435 \u043E\u0442\u0434\u0430\u044E\u0442 \u0432\u0441\u0451 \u0442\u0435\u043F\u043B\u043E, \u043D\u0430\u0440\u0443\u0436\u0443 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u043D\u0435\u0439.", "\u041D\u043E\u0433\u0438 \u0432\u0440\u0430\u0433\u043E\u0432 \u043F\u0440\u0438\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A \u0437\u0435\u043C\u043B\u0435.", "#d8f6ff", 3.2, 1, 9, 0.75, { r: 5.4, arc: 1, wind: 0.34, kb: 1, st: { root: 1.6, slow: 4 } }]
);
M2(
  "fwisp",
  ["\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u0430", "\u0421\u043E\u0441\u0443\u043B\u044C\u043A\u0430 \u0441 \u043F\u0430\u043B\u044C\u0446\u0430", "\u041F\u043E\u0442 \u043D\u0430 \u043F\u0430\u043B\u044C\u0446\u0435 \u0437\u0430\u043C\u0435\u0440\u0437\u0430\u0435\u0442 \u0438 \u0441\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0438\u0433\u043B\u043E\u0439.", "\u041F\u0440\u043E\u0448\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0441\u043A\u0432\u043E\u0437\u044C.", "#b8ecff", 2.9, 1, 5, 0.45, { r: 0.5, L: 16, wind: 0.22, kb: 2, pen: 1, crit: 0.15, st: { slow: 3 } }],
  ["\u0421\u0442\u0443\u0436\u0430", "\u041E\u0437\u043D\u043E\u0431", "\u041C\u044B\u0448\u0446\u044B \u0434\u0440\u043E\u0436\u0430\u0442 \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E, \u0447\u0442\u043E \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0430\u0434\u0430\u0435\u0442 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430.", "\u0414\u0432\u0435 \u0432\u043E\u043B\u043D\u044B \u0445\u043E\u043B\u043E\u0434\u0430 \u043F\u043E\u0434\u0440\u044F\u0434.", "#d8f6ff", 3.2, 2, 9, 0.9, { r: 3.4, dt: 0.3, wind: 0.2, kb: 1, st: { slow: 4, weak: 3 } }]
);
M2("igolem", "golem_0", ["\u041B\u0435\u0434\u044F\u043D\u044B\u0435 \u0448\u0438\u043F\u044B", "\u041C\u043E\u0440\u043E\u0437 \u043F\u043E \u0437\u0435\u043C\u043B\u0435", "\u041F\u044F\u0442\u043A\u0430 \u0441\u043A\u0440\u0435\u0431\u0451\u0442 \u0437\u0435\u043C\u043B\u044E, \u0438 \u0437\u0430 \u043D\u0435\u0439 \u0440\u0430\u0441\u0442\u0443\u0442 \u0438\u0433\u043B\u044B \u0438\u043D\u0435\u044F.", "\u041A\u0442\u043E \u043D\u0430\u0441\u0442\u0443\u043F\u0438\u043B, \u0442\u043E\u0442 \u0441\u0442\u043E\u0438\u0442.", "#a8e4ff", 4, 1, 10, 0.75, { r: 1.5, L: 9.5, wind: 0.24, kb: 2, po: 40, st: { root: 1.8 } }]);
M2(
  "yeti",
  ["\u041B\u0430\u043F\u0430", "\u041C\u0435\u0434\u0432\u0435\u0436\u0438\u0439 \u0445\u0443\u043A", "\u041F\u043B\u0435\u0447\u043E, \u0441\u043F\u0438\u043D\u0430 \u0438 \u0431\u0435\u0434\u0440\u043E \u0431\u044C\u044E\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043A\u0443\u043B\u0430\u043A\u043E\u043C.", "\u041B\u043E\u043C\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443.", B, 3.4, 1, 6, 0.65, { r: 2.6, arc: 2, near: 1.8, wind: 0.28, kb: 10, po: 70 }],
  ["\u041F\u0440\u044B\u0436\u043E\u043A \u0439\u0435\u0442\u0438", "\u0421\u0443\u0433\u0440\u043E\u0431", "\u041F\u0440\u044B\u0436\u043E\u043A, \u0438 \u043F\u043E\u0434 \u0432\u0430\u043C\u0438 \u0432\u0437\u0434\u044B\u043C\u0430\u0435\u0442\u0441\u044F \u0432\u0441\u0451, \u0447\u0442\u043E \u043B\u0435\u0436\u0430\u043B\u043E \u043D\u0430 \u0437\u0435\u043C\u043B\u0435.", "\u0417\u0430\u0441\u044B\u043F\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432: \u0443\u0434\u0430\u0440 \u0441\u043B\u0430\u0431\u0435\u0435, \u0437\u0430\u0442\u043E \u043D\u0430\u0434\u043E\u043B\u0433\u043E.", "#e8f6ff", 3.6, 1, 9, 0.9, { r: 3.4, wind: 0.48, kb: 3, po: 45, st: { slow: 5, stun: 0.7 } }]
);
M2(
  "eyeti",
  "yeti_0",
  ["\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u043A\u043E\u043C", "\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u043A\u043E\u043C", "\u041B\u0430\u0434\u043E\u043D\u0438 \u043A\u0430\u0442\u044F\u0442 \u0432\u043E\u0437\u0434\u0443\u0445 \u0441 \u043F\u044B\u043B\u044C\u044E, \u043F\u043E\u043A\u0430 \u0448\u0430\u0440 \u043D\u0435 \u0441\u0442\u0430\u043D\u0435\u0442 \u0432\u044B\u0448\u0435 \u043F\u043E\u044F\u0441\u0430.", "\u041A\u043E\u043C \u0440\u0430\u0441\u0442\u0451\u0442 \u043D\u0430 \u0445\u043E\u0434\u0443 \u0438 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432.", "#eef8ff", 4.4, 2, 11, 0.85, { r: 1.6, L: 13, wind: 0.4, kb: 8, po: 45, st: { stun: 0.6, slow: 3 } }],
  ["\u0420\u0451\u0432 \u043F\u0435\u0440\u0435\u0432\u0430\u043B\u0430", "\u041B\u0430\u0432\u0438\u043D\u0430 \u0432 \u0433\u043E\u0440\u043B\u0435", "\u041D\u0438\u0437\u043A\u0438\u0439 \u0440\u0451\u0432, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0441 \u043A\u0440\u044B\u0448 \u0441\u044A\u0435\u0437\u0436\u0430\u0435\u0442 \u0441\u043D\u0435\u0433.", "\u0412\u0440\u0430\u0433\u0438 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u043F\u044F\u0442\u044F\u0442\u0441\u044F \u0438 \u0431\u044C\u044E\u0442 \u0441\u043B\u0430\u0431\u0435\u0435.", Z, 2.8, 1, 13, 1, { r: 6.6, arc: 1.3, wind: 0.42, kb: 9, st: { weak: 6, stun: 0.6 } }]
);
M2("scorp", "crab_0", ["\u0416\u0430\u043B\u043E", "\u0416\u0430\u043B\u043E", "\u0420\u0443\u043A\u0438 \u0432 \u043F\u043E\u043B, \u0442\u0435\u043B\u043E \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0435\u0442\u0441\u044F, \u0438 \u043F\u044F\u0442\u043A\u0430 \u043F\u0440\u0438\u043B\u0435\u0442\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u0433\u043E\u043B\u043E\u0432\u0443.", "\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u044F\u0434.", Y2, 3.6, 1, 7, 0.7, { r: 1.5, L: 3.6, near: 2.6, wind: 0.32, kb: 2, crit: 0.25, po: 40, st: { poison: 8 } }]);
M2("escorp", "crab_0", "scorp_1", ["\u0412\u0435\u0435\u0440 \u044F\u0434\u0430", "\u041F\u043B\u0435\u0432\u043E\u043A \u043A\u043E\u0431\u0440\u044B", "\u0413\u043E\u043B\u043E\u0432\u0430 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0434\u0443\u0433\u0443, \u043A\u0430\u043F\u043B\u0438 \u043B\u0435\u0442\u044F\u0442 \u0432\u0435\u0435\u0440\u043E\u043C.", "\u041A\u0430\u0436\u0434\u0430\u044F \u043F\u0440\u043E\u0436\u0438\u0433\u0430\u0435\u0442 \u043F\u043E-\u0441\u0432\u043E\u0435\u043C\u0443.", Y2, 3.8, 3, 10, 0.65, { r: 7, arc: 1.1, dt: 0.1, wind: 0.22, kb: 0, st: { poison: 6, weak: 3 } }]);
M2("sgolem", "golem_0", ["\u041F\u0435\u0441\u0447\u0430\u043D\u0430\u044F \u0431\u0443\u0440\u044F", "\u041F\u0435\u0441\u0447\u0430\u043D\u044B\u0439 \u0432\u043E\u043B\u0447\u043E\u043A", "\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u044B\u043B\u044C, \u043F\u044B\u043B\u044C \u0440\u0435\u0436\u0435\u0442, \u043A\u0430\u043A \u0442\u0451\u0440\u043A\u0430.", "\u0412\u043D\u0443\u0442\u0440\u0438 \u0432\u0438\u0445\u0440\u044F \u043F\u043E \u0432\u0430\u043C \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u043D\u044C\u0448\u0435.", S2, 4.4, 5, 11, 1.2, { r: 3.6, dt: 0.2, kb: 1, po: 10, buff: { def: 0.5 }, t: 1.4, st: { slow: 2 } }]);
M2(
  "nomad",
  ["\u041A\u0440\u0438\u0432\u043E\u0439 \u043A\u043B\u0438\u043D\u043E\u043A", "\u041F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446", "\u0420\u0443\u043A\u0430 \u0438\u0434\u0451\u0442 \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445 \u043F\u043E \u043A\u0440\u0443\u0433\u0443, \u043B\u0430\u0434\u043E\u043D\u044C \u0440\u0435\u0431\u0440\u043E\u043C.", "\u041F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442.", A2, 3.2, 1, 5, 0.55, { r: 3, arc: 1.5, near: 2, wind: 0.2, kb: 2, po: 36, st: { stun: 0.4, bleed: 3 } }],
  ["\u041D\u0430\u0431\u0435\u0433", "\u041D\u0430\u0431\u0435\u0433", "\u0421\u043A\u0432\u043E\u0437\u044C \u0441\u0442\u0440\u043E\u0439, \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u043D\u0430 \u043F\u044F\u0442\u043A\u0435, \u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0441\u043A\u0432\u043E\u0437\u044C \u0441\u0442\u0440\u043E\u0439.", "\u0414\u0432\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0437\u0430 \u043E\u0434\u0438\u043D \u0432\u0434\u043E\u0445.", F2, 4.4, 2, 10, 0.85, { r: 1.7, D: 6.5, near: 6, kb: 3, inv: 0.75, po: 28 }]
);
M2("nomadA", ["\u0412\u0435\u0435\u0440 \u043D\u043E\u0436\u0435\u0439", "\u0422\u0440\u0438 \u0449\u0435\u043F\u043A\u0438", "\u0422\u0440\u0438 \u043A\u0430\u043C\u0435\u0448\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438, \u043E\u0434\u0438\u043D \u0432\u0437\u043C\u0430\u0445.", "\u0412 \u0443\u043F\u043E\u0440 \u043F\u043E\u043F\u0430\u0434\u0430\u044E\u0442 \u0432\u0441\u0435 \u0442\u0440\u0438.", S2, 3.4, 3, 5.5, 0.45, { r: 0.45, L: 13, wind: 0.17, kb: 1, crit: 0.2, po: 12, st: { bleed: 3 } }]);
M2(
  "nomadB",
  ["\u0421\u0435\u0447\u044C \u0432\u0435\u0442\u0440\u0430", "\u0420\u044B\u0436\u0438\u0439 \u0432\u0435\u0442\u0435\u0440", "\u0427\u0435\u0442\u044B\u0440\u0435 \u0443\u0434\u0430\u0440\u0430, \u043A\u0430\u0436\u0434\u044B\u0439 \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0438 \u043D\u043E\u0433\u0438 \u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0432\u0441\u0442\u0430\u044E\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u043E.", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0434\u0430\u0440\u043E\u0432 \u0440\u0430\u0441\u0442\u0451\u0442 \u043D\u0430 \u0433\u043B\u0430\u0437\u0430\u0445.", F2, 4, 4, 7, 0.8, { r: 2.6, arc: 1.8, near: 1.9, grow: 0.2, kb: 1, po: 14 }],
  ["\u0421\u0430\u043C\u0443\u043C", "\u0421\u0430\u043C\u0443\u043C", "\u041E\u0434\u0438\u043D \u043E\u0431\u043E\u0440\u043E\u0442, \u0438 \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u0432\u043E\u0437\u0434\u0443\u0445 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u0441 \u043D\u043E\u0433.", "\u041F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442.", F2, 4, 1, 10, 0.7, { r: 4.2, wind: 0.28, kb: 9, po: 50, st: { burn: 4 } }]
);
M2(
  "mummy",
  ["\u0423\u0434\u0430\u0440 \u0432 \u0431\u0438\u043D\u0442\u0430\u0445", "\u041A\u0443\u043B\u0430\u043A \u0432 \u0431\u0438\u043D\u0442\u0430\u0445", "\u0420\u0443\u043A\u0430 \u0431\u0443\u0434\u0442\u043E \u0447\u0443\u0436\u0430\u044F \u0438 \u0442\u044F\u0436\u0451\u043B\u0430\u044F. \u0417\u0430\u0442\u043E \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442.", "\u0414\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0443\u0440\u043E\u043D \u043F\u043E \u0432\u0430\u043C \u043D\u0438\u0436\u0435 \u043D\u0430 30%.", "#e8d8a8", 3.2, 1, 6, 0.65, { r: 2.5, arc: 1.4, near: 1.8, wind: 0.3, kb: 5, po: 44, buff: { def: 0.3 }, t: 2 }],
  ["\u0411\u0438\u043D\u0442\u044B", "\u0420\u0430\u0437\u043C\u043E\u0442\u0430\u0442\u044C", "\u041F\u0430\u043B\u044C\u0446\u044B \u0445\u0432\u0430\u0442\u0430\u044E\u0442 \u043A\u0440\u0430\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043E\u0439 \u043B\u0435\u043D\u0442\u044B \u0438 \u0440\u0432\u0443\u0442 \u043D\u0430 \u0441\u0435\u0431\u044F.", "\u0412\u0440\u0430\u0433 \u043A\u0440\u0443\u0442\u0438\u0442\u0441\u044F \u0432\u043E\u043B\u0447\u043A\u043E\u043C \u0438 \u0435\u0434\u0435\u0442 \u043A \u0432\u0430\u043C.", "#f0e0b0", 3.4, 1, 9, 0.7, { r: 1, L: 9, wind: 0.24, kb: 0, pullR: 9, po: 30, st: { slow: 4, mute: 2 } }]
);
M2(
  "b_crab",
  ["\u041A\u043B\u0435\u0448\u043D\u044F-\u0433\u0438\u043B\u044C\u043E\u0442\u0438\u043D\u0430", "\u0413\u0438\u043B\u044C\u043E\u0442\u0438\u043D\u0430", "\u0414\u0432\u0435 \u0440\u0443\u043A\u0438 \u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u043D\u043E\u0436\u043D\u0438\u0446\u0430\u043C\u0438 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \u0448\u0435\u0438.", "\u0420\u0430\u043D\u0435\u043D\u044B\u043C \u043D\u0438\u0436\u0435 \u0442\u0440\u0435\u0442\u0438 \u2014 \u043D\u0430 60% \u0431\u043E\u043B\u044C\u043D\u0435\u0435.", K2, 4.2, 1, 7, 0.7, { r: 3, arc: 1.4, near: 2.1, wind: 0.3, kb: 0, exec: 0.6, po: 60, st: { bleed: 6 } }],
  ["\u041F\u0430\u043D\u0446\u0438\u0440\u0435\u043C \u043E\u0437\u0435\u043C\u044C", "\u041F\u0430\u043D\u0446\u0438\u0440\u0435\u043C \u043E\u0437\u0435\u043C\u044C", "\u041F\u0440\u044B\u0436\u043E\u043A \u0441\u043F\u0438\u043D\u043E\u0439 \u0432\u043D\u0438\u0437. \u0421\u043F\u0438\u043D\u0430 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442, \u0437\u0435\u043C\u043B\u044F \u043D\u0435\u0442.", "\u0429\u0438\u0442 \u0432 12% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.", S2, 5.2, 1, 13, 1, { r: 5, wind: 0.46, kb: 5, po: 80, shield: 0.12, t: 6, st: { stun: 1.2 } }],
  "ecrab_1",
  ["\u0413\u0435\u0439\u0437\u0435\u0440\u044B", "\u041F\u0440\u0438\u0431\u043E\u0439", "\u041E\u0431\u0435 \u043B\u0430\u0434\u043E\u043D\u0438 \u0442\u043E\u043B\u043A\u0430\u044E\u0442 \u0437\u0435\u043C\u043B\u044E, \u0438 \u0432\u043E\u043B\u043D\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441\u0430\u043C\u0430.", "\u0422\u0440\u0438 \u0432\u0430\u043B\u0430 \u043F\u043E\u0434\u0440\u044F\u0434, \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0430\u043B\u044C\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E.", W, 5.4, 3, 14, 1, { r: 2, L: 13, dt: 0.22, wind: 0.3, kb: 7, po: 30, st: { slow: 3 } }],
  ["\u0412\u044B\u0432\u043E\u0434\u043E\u043A \u043A\u0440\u0430\u0431\u043E\u0432", "\u0421\u043E\u0442\u043D\u044F \u0449\u0438\u043F\u043A\u043E\u0432", "\u041F\u0430\u043B\u044C\u0446\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0441\u0430\u043C\u0438. \u0421\u0447\u0438\u0442\u0430\u0442\u044C \u0431\u0435\u0441\u043F\u043E\u043B\u0435\u0437\u043D\u043E.", "\u0420\u0432\u0451\u0442 \u0431\u0440\u043E\u043D\u044E: \u0432\u0440\u0430\u0433 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.", K2, 5.6, 10, 16, 1.2, { r: 2.5, arc: 1.4, near: 1.8, dt: 0.09, kb: 0, po: 7, st: { bleed: 5, weak: 3 } }]
);
M2(
  "b_capt",
  ["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0434\u043E\u0432\u043E\u0434", "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0434\u043E\u0432\u043E\u0434", "\u041F\u043E\u043A\u043B\u043E\u043D, \u0448\u0430\u0433 \u0438 \u0443\u043A\u043E\u043B \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u043F\u043E\u0434 \u0440\u0451\u0431\u0440\u0430.", "+50% \u043A \u0448\u0430\u043D\u0441\u0443 \u043A\u0440\u0438\u0442\u0430.", "#8affd8", 4, 1, 7, 0.6, { r: 1, L: 4.4, near: 2.6, wind: 0.24, kb: 3, crit: 0.5, po: 40 }],
  ["\u0410\u0431\u043E\u0440\u0434\u0430\u0436", "\u0410\u0431\u043E\u0440\u0434\u0430\u0436", "\u0420\u0430\u0437\u0431\u0435\u0433, \u043F\u0440\u044B\u0436\u043E\u043A \u043D\u0430 \u043F\u043B\u0435\u0447\u0438 \u0438 \u0443\u0434\u0430\u0440 \u0441 \u0434\u0432\u0443\u0445 \u043D\u043E\u0433.", "\u041B\u0435\u0442\u0438\u0442 \u0447\u0435\u0440\u0435\u0437 \u0433\u043E\u043B\u043E\u0432\u044B.", B, 5.2, 1, 12, 0.8, { r: 2, D: 11, near: 10, wind: 0.3, kb: 9, inv: 0.5, po: 70, st: { stun: 0.9 } }],
  ["\u0411\u043E\u0440\u0442\u043E\u0432\u043E\u0439 \u0437\u0430\u043B\u043F", "\u0411\u043E\u0440\u0442\u043E\u0432\u043E\u0439 \u0437\u0430\u043B\u043F", "\u041F\u044F\u0442\u044C \u0445\u043B\u043E\u043F\u043A\u043E\u0432, \u043A\u0430\u043A \u043F\u044F\u0442\u044C \u043F\u0443\u0448\u0435\u043A, \u0441\u043B\u0435\u0432\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u041A\u0430\u0436\u0434\u044B\u0439 \u043D\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E.", F2, 5.6, 2, 14, 1.1, { r: 2.1, L: 13, wind: 0.24, kb: 4, po: 26, st: { burn: 3 } }],
  ["\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043F\u0430\u043B\u0443\u0431\u0443", "\u0421\u0432\u0438\u0441\u0442\u0430\u0442\u044C \u0432\u0441\u0435\u0445", "\u0421\u0432\u0438\u0441\u0442, \u0438 \u0440\u044F\u0434\u043E\u043C \u0432\u0441\u0442\u0430\u044E\u0442 \u0434\u0432\u043E\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0443\u0436\u0435 \u043D\u0435\u0442.", "\u0412\u043E\u0441\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434: +25% \u0443\u0440\u043E\u043D\u0430, \u043A\u0430\u0436\u0434\u044B\u0439 \u0443\u0434\u0430\u0440 \u043B\u0435\u0447\u0438\u0442.", "#8affd8", 0, 0, 22, 0.8, { r: 7, buff: { dmg: 0.25, leech: 0.08 }, t: 8 }]
);
M2(
  "b_yeti",
  ["\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043C\u043E\u043B\u043E\u0442", "\u0414\u0432\u0443\u043C\u044F \u043A\u0443\u043B\u0430\u043A\u0430\u043C\u0438 \u043F\u043E \u043B\u044C\u0434\u0443", "\u041A\u0443\u043B\u0430\u043A\u0438 \u043F\u0430\u0434\u0430\u044E\u0442 \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438, \u043B\u0435\u0432\u044B\u0439, \u043F\u0440\u0430\u0432\u044B\u0439, \u0438 \u043B\u0451\u0434 \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F.", "\u0412\u0442\u043E\u0440\u043E\u0439 \u0443\u0434\u0430\u0440 \u0431\u044C\u0451\u0442 \u0432\u0441\u0435\u0445 \u0432\u043E\u043A\u0440\u0443\u0433.", "#d8f0ff", 4.4, 2, 7, 0.85, { r: 3.4, arc: 1.8, near: 2.2, wind: 0.24, kb: 5, po: 40 }],
  ["\u041B\u0430\u0432\u0438\u043D\u0430", "\u041B\u0430\u0432\u0438\u043D\u0430", "\u0411\u0435\u0433 \u0441 \u0433\u043E\u0440\u044B \u0431\u0435\u0437 \u0433\u043E\u0440\u044B. \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F.", "\u0421\u0433\u0440\u0435\u0431\u0430\u0435\u0442 \u0432\u0441\u0435\u0445 \u0438 \u043D\u0435\u0441\u0451\u0442 \u0441 \u0441\u043E\u0431\u043E\u0439.", "#eef8ff", 5.4, 2, 13, 0.9, { r: 2, D: 10, near: 9, kb: 12, inv: 0.5, po: 50, st: { slow: 4 } }],
  ["\u041E\u0431\u0432\u0430\u043B \u0441\u043E\u0441\u0443\u043B\u0435\u043A", "\u0421\u043E\u0441\u0443\u043B\u044C\u043A\u0438 \u0441 \u043A\u0440\u044B\u0448\u0438", "\u0423\u0434\u0430\u0440 \u043F\u043E \u0432\u043E\u0437\u0434\u0443\u0445\u0443 \u043D\u0430\u0434 \u0433\u043E\u043B\u043E\u0432\u043E\u0439, \u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u044B\u043F\u043B\u0435\u0442\u0441\u044F \u043B\u0451\u0434.", "\u041F\u0430\u0434\u0430\u044E\u0442 \u0442\u0443\u0434\u0430, \u0433\u0434\u0435 \u0441\u0442\u043E\u044F\u0442 \u0432\u0440\u0430\u0433\u0438.", "#a8e4ff", 5.4, 3, 14, 1.2, { r: 1.8, L: 13, wind: 0.3, kb: 1, po: 24, st: { slow: 4, stun: 0.4 } }],
  ["\u0411\u0435\u043B\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E", "\u0411\u0435\u043B\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E", "\u041A\u0440\u0438\u043A \u0443\u0445\u043E\u0434\u0438\u0442 \u043A\u0440\u0443\u0433\u043E\u043C, \u0438 \u043A\u0440\u0443\u0433 \u0431\u0435\u043B\u0435\u0435\u0442.", "\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u043C\u0451\u0440\u0437\u043D\u0443\u0442 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0431\u043B\u0438\u0436\u043D\u0438\u0445.", "#ffffff", 5, 1, 14, 1, { r: 7.6, r0: 1.5, wind: 0.4, kb: 2, far: 0.08, po: 50, st: { root: 2, slow: 4 } }],
  "b_vorduk_3"
);
M2(
  "b_frost",
  ["\u041A\u0443\u043B\u0430\u043A \u043B\u0435\u0434\u043D\u0438\u043A\u0430", "\u041A\u0443\u043B\u0430\u043A \u043B\u0435\u0434\u043D\u0438\u043A\u0430", "\u041A\u0443\u043B\u0430\u043A \u043E\u0431\u0440\u0430\u0441\u0442\u0430\u0435\u0442 \u0438\u0437\u043C\u043E\u0440\u043E\u0437\u044C\u044E \u0435\u0449\u0451 \u043D\u0430 \u0437\u0430\u043C\u0430\u0445\u0435.", "\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u043C \u0438 \u043F\u0440\u0438\u043C\u0451\u0440\u0437\u0448\u0438\u043C \u0432\u0440\u0430\u0433\u0430\u043C \u2014 \u0432 \u043F\u043E\u043B\u0442\u043E\u0440\u0430 \u0440\u0430\u0437\u0430 \u0431\u043E\u043B\u044C\u043D\u0435\u0435.", "#8ed4ff", 4.2, 1, 7, 0.8, { r: 3.2, arc: 1.7, near: 2, wind: 0.36, kb: 8, coldk: 0.5, po: 70, st: { slow: 5 } }],
  ["\u0422\u0440\u0435\u0449\u0438\u043D\u0430", "\u0422\u0440\u0435\u0449\u0438\u043D\u0430 \u0432\u043E \u043B\u044C\u0434\u0443", "\u0423\u0434\u0430\u0440 \u043F\u044F\u0442\u043A\u043E\u0439, \u0442\u0440\u0435\u0441\u043A, \u0438 \u0437\u0435\u043C\u043B\u044F \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432\u0435\u0442\u0432\u044F\u043C\u0438.", "\u0422\u0440\u0438 \u0432\u0435\u0442\u0432\u0438, \u0442\u0440\u0438 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F.", "#a8e4ff", 5.4, 1, 14, 0.95, { r: 1.5, L: 13, wind: 0.34, kb: 3, po: 60, st: { root: 1.6, stun: 0.6 } }],
  ["\u0413\u0440\u0430\u0434", "\u0413\u0440\u0430\u0434", "\u041A\u0430\u043C\u0435\u0448\u043A\u0438 \u0432 \u0433\u043E\u0440\u0441\u0442\u0438 \u0437\u0430\u043C\u0435\u0440\u0437\u0430\u044E\u0442 \u043D\u0430 \u043B\u0435\u0442\u0443 \u0438 \u0431\u044C\u044E\u0442, \u043A\u0430\u043A \u0433\u0440\u0430\u0434.", "\u041F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439.", "#d8f6ff", 5.6, 5, 15, 1.4, { r: 2.6, L: 12, dt: 0.16, wind: 0.4, kb: 0, po: 10, st: { slow: 3 } }],
  ["\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u043A\u0443\u043F\u043E\u043B", "\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u0431\u0440\u043E\u043D\u044F", "\u041A\u043E\u0436\u0430 \u043A\u0430\u043C\u0435\u043D\u0435\u0435\u0442 \u043E\u0442 \u0445\u043E\u043B\u043E\u0434\u0430, \u0430 \u043F\u043E\u0442\u043E\u043C \u043E\u0441\u043A\u043E\u043B\u043A\u0438 \u043B\u0435\u0442\u044F\u0442 \u0432\u043E \u0432\u0441\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.", "\u0429\u0438\u0442 \u0432 20% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u043D\u0430 \u0448\u0435\u0441\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434.", "#c8f0ff", 3.6, 1, 18, 0.95, { r: 4.6, wind: 0.5, shield: 0.2, t: 6, kb: 6, po: 40, st: { slow: 4 } }],
  "b_golem_4"
);
M2(
  "b_scorp",
  ["\u0422\u0438\u0441\u043A\u0438", "\u0422\u0438\u0441\u043A\u0438", "\u041B\u043E\u043A\u0442\u0438 \u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439 \u0432\u0440\u0430\u0433\u0430. \u0414\u044B\u0448\u0430\u0442\u044C \u0435\u043C\u0443 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0447\u0435\u043C.", "\u0414\u0435\u0440\u0436\u0438\u0442 \u0434\u0432\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0438 \u043B\u043E\u043C\u0430\u0435\u0442 \u0441\u0442\u043E\u0439\u043A\u0443.", K2, 4.2, 3, 7.5, 0.85, { r: 2.6, arc: 1.4, near: 1.9, dt: 0.2, wind: 0.22, kb: 0, po: 40, st: { root: 2 } }],
  ["\u0416\u0430\u043B\u043E \u043C\u0430\u0442\u0435\u0440\u0438", "\u041F\u043E\u0446\u0435\u043B\u0443\u0439 \u043C\u0430\u0442\u0435\u0440\u0438", "\u041F\u0440\u044B\u0436\u043E\u043A, \u043F\u0435\u0440\u0435\u0432\u043E\u0440\u043E\u0442, \u0438 \u043E\u0431\u0435 \u043F\u044F\u0442\u043A\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442 \u043E\u0434\u043D\u0443 \u0442\u043E\u0447\u043A\u0443.", "\u0421\u0430\u043C\u044B\u0439 \u0434\u043E\u043B\u0433\u0438\u0439 \u044F\u0434 \u0438\u0437 \u0432\u0441\u0435\u0445.", Y2, 5.2, 1, 12, 0.9, { r: 1.9, D: 7.5, near: 7, wind: 0.42, kb: 2, inv: 0.5, crit: 0.3, po: 60, st: { poison: 14, stun: 0.5 } }],
  ["\u0418\u0437-\u043F\u043E\u0434 \u043F\u0435\u0441\u043A\u0430", "\u041D\u044B\u0440\u043E\u043A \u0432 \u043F\u0435\u0441\u043E\u043A", "\u0412\u044B \u0443\u0445\u043E\u0434\u0438\u0442\u0435 \u0432 \u0437\u0435\u043C\u043B\u044E \u043F\u043E \u043C\u0430\u043A\u0443\u0448\u043A\u0443 \u0438 \u0432\u044B\u043D\u044B\u0440\u0438\u0432\u0430\u0435\u0442\u0435 \u043F\u043E\u0434 \u0432\u0440\u0430\u0433\u043E\u043C.", "\u041F\u043E\u0434 \u0437\u0435\u043C\u043B\u0451\u0439 \u0432\u0430\u0441 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u044C.", S2, 5.8, 1, 15, 1.1, { r: 3, L: 12, wind: 0.62, kb: 4, inv: 0.9, po: 80, st: { stun: 1.3 } }],
  "escorp_2",
  ["\u0412\u044B\u0432\u043E\u0434\u043E\u043A", "\u0429\u0435\u043A\u043E\u0442\u043A\u0430", "\u041F\u043E \u0432\u0440\u0430\u0433\u0443 \u0431\u0435\u0433\u0430\u044E\u0442 \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u0432, \u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0436\u0430\u043B\u0438\u0442.", "\u0412\u0440\u0430\u0433 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u043D\u0438 \u0431\u0438\u0442\u044C, \u043D\u0438 \u0441\u0442\u043E\u044F\u0442\u044C.", N, 5, 8, 16, 1, { r: 2.4, arc: 1.4, near: 1.8, dt: 0.1, kb: 0, po: 8, st: { mute: 3, weak: 4, poison: 4 } }]
);
M2(
  "b_phar",
  ["\u041F\u043E\u0441\u043E\u0445 \u0446\u0430\u0440\u044F", "\u0426\u0430\u0440\u0441\u043A\u0438\u0439 \u0436\u0435\u0441\u0442", "\u041E\u0434\u043D\u0430 \u0440\u0443\u043A\u0430, \u043E\u0434\u0438\u043D \u043B\u0435\u043D\u0438\u0432\u044B\u0439 \u0432\u0437\u043C\u0430\u0445. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0435\u043B\u0430\u044E\u0442 \u0434\u0440\u0443\u0433\u0438\u0435, \u0430 \u0438\u0445 \u043D\u0435\u0442.", "\u0421\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0435\u0445 \u043F\u0435\u0440\u0435\u0434 \u0432\u0430\u043C\u0438.", "#ffd86a", 4.4, 1, 7, 0.65, { r: 3.8, arc: 2.6, near: 2.3, wind: 0.26, kb: 11, po: 50 }],
  ["\u041B\u0443\u0447 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430", "\u041B\u0443\u0447 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430", "\u041B\u0430\u0434\u043E\u043D\u0438 \u043B\u043E\u0432\u044F\u0442 \u0441\u0432\u0435\u0442 \u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u044E\u0442 \u0435\u0433\u043E \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439.", "\u041F\u0440\u043E\u0448\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u043E\u0439 \u0438 \u043E\u0431\u0436\u0438\u0433\u0430\u0435\u0442.", "#ffe08a", 6, 4, 15, 1.1, { r: 1.3, L: 15, dt: 0.14, wind: 0.4, kb: 2, pen: 1, po: 20, st: { burn: 5 } }],
  ["\u0421\u0443\u0434", "\u0421\u0443\u0434", "\u041F\u0430\u043B\u0435\u0446 \u0432\u0432\u0435\u0440\u0445, \u043F\u0430\u0443\u0437\u0430, \u043F\u0430\u043B\u0435\u0446 \u0432\u043D\u0438\u0437.", "\u0421\u0435\u043C\u044C \u0441\u0442\u043E\u043B\u043F\u043E\u0432 \u0431\u044C\u044E\u0442 \u043F\u043E \u0432\u0438\u043D\u043E\u0432\u0430\u0442\u044B\u043C.", "#ffd86a", 6, 3, 16, 1.3, { r: 2.1, L: 14, dt: 0.11, wind: 0.42, kb: 2, po: 26, st: { stun: 0.5 } }],
  ["\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0447\u0430\u0441\u044B", "\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0447\u0430\u0441\u044B", "\u041A\u0440\u0443\u0433 \u043B\u0430\u0434\u043E\u043D\u044F\u043C\u0438 \u0432 \u043E\u0434\u043D\u0443 \u0441\u0442\u043E\u0440\u043E\u043D\u0443, \u043A\u0440\u0443\u0433 \u0432 \u0434\u0440\u0443\u0433\u0443\u044E. \u0412\u0440\u0435\u043C\u044F \u043F\u0443\u0442\u0430\u0435\u0442\u0441\u044F.", "\u0412\u0440\u0430\u0433\u0438 \u0437\u0430\u043C\u0438\u0440\u0430\u044E\u0442 \u043D\u0430 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B.", "#e8d090", 4, 1, 20, 1.2, { r: 9, wind: 0.55, kb: 0, halt: 3, po: 30, st: { slow: 6 } }],
  ["\u0412\u0435\u0447\u043D\u0430\u044F \u0441\u0442\u0440\u0430\u0436\u0430", "\u0412\u0435\u0447\u043D\u043E\u0441\u0442\u044C", "\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F, \u0438 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u043C\u0435\u0440\u0442\u044C.", "\u0421\u0435\u043C\u044C \u0441\u0435\u043A\u0443\u043D\u0434: \u043B\u0435\u0447\u0438\u0442 \u043F\u043E 3% \u0438 \u0433\u0430\u0441\u0438\u0442 40% \u0443\u0440\u043E\u043D\u0430.", "#ffd86a", 0, 0, 26, 0.9, { buff: { regen: 0.03, def: 0.4 }, t: 7 }]
);
for (const r of "rabbit aKick|slime aWhip|bslime aPalm goo|bat aFinger|wolf aJaws aDash|swolf aJaws aGhost|golem fist aStomp|egolem aFall aStomp aCrack|mandr aKick aSpit|emandr aWhip shout aSpit|spider aFinger trap|wisp aPalm aFlick|treant aElbow aCrack|mimic aClap grab|statue aPalm aElbow|goblin aPalm fist|goblinA aRock|goblinB fist aFall|bandit aPalm aFinger|banditA multi aDash|banditB aPalm aKick aElbow|knight slash whirl|imp fire fire|werem aClaw aDash|werew aClaw aKick|cult wave aFall heal|b_golem fist quake aCrack aRock aRock|b_graz aFlicks hand aRing aGhost breath|b_urfeya aKick aDash shout goo|b_krok aJaws whirl rage aClap|b_queen aWhip shout aSpit orbit leaf|b_kutan aFlick aFlicks aClap shout aStomp|b_vorduk aJaws aFall rage aGhost|b_orb aCouple aCouple dashcut aRing aFall aFlicks|b_shade multi aGhost hole aBarrage|b_alpha goo aHeart breath quake|b_cursed aClaw aFall goo aRing multi|b_demon fire fist fire multi aRing aRock|b_akio fist bolt orbit|b_chakan fist whirl storm|b_enar bow aBarrage aFlicks|b_kali fire fire whirl|b_padal bone grab aPalm multi|b_two aCouple hole aGhost aRing wave duo".split("|")) {
  const [k, ...L2] = r.split(" ");
  L2.forEach((c, i) => {
    const q = SKILLS["ad_" + k + "_" + i];
    if (q) q.ic = c;
  });
}
var ADL = Object.keys(ADA);
var adaptOf = (kind, i) => {
  const k = kind + "_" + i;
  return ADA[k] ? k : ALIAS[k] || ALIAS2[k] || null;
};
var AK = { gnoll: "werem", gnollA: "bandit", gnollK: "werew", cspid: "spider", cspidE: "spider", ant: "crab", antS: "ecrab", antA: "spider", worm: "scorp", b_gnoll: "b_alpha", b_bear: "b_yeti", b_web: "b_queen", b_ant: "b_crab", b_mant: "b_akio", b_hive: "b_queen", b_maw: "b_scorp" };
var ALIAS2 = {};
for (const k in AK) for (let i = 0; i < 6; i++) for (const j of [i, i % 3, i % 2, 0]) {
  const q = AK[k] + "_" + j, v = ADA[q] ? q : ALIAS[q];
  if (v) {
    ALIAS2[k + "_" + i] = v;
    break;
  }
}
var OLD2 = { flick: "b_kutan_0", barrage: "b_enar_1", godspeed: "b_akio_1", gaze: "b_vorduk_2", fear: "b_queen_1", blast: "cult_0", breath: "b_alpha_2", rush: "werem_1", spinfist: "b_chakan_1", quake: "b_alpha_3", vanish: "b_alpha_1", bone: "b_padal_0" };
function migrateAd(c) {
  if (!c.kn && !c.cp) return;
  const f = (k) => ADA[k] ? k : OLD2[k] || null;
  c.kn = [...new Set((c.kn || []).map(f).filter(Boolean))];
  const cp = (c.cp || []).map(f);
  c.cp = [0, 1, 2].map((i) => cp[i] && cp.indexOf(cp[i]) === i ? cp[i] : null);
}
for (const k in MOBS) if (MOBS[k].atk && MOBS[k].atk.length && !AK[k] && (!ADK[k] || ADK[k].length !== MOBS[k].atk.length)) console.error("\u0430\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u044F: \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0440\u0438\u0451\u043C\u043E\u0432", k, MOBS[k].atk.length, ADK[k] && ADK[k].length);

// src/net/fdata.js
var GD = { fist: 0.6, sword: 0.82, great: 0.74, katana: 0.66, daggers: 0.5, spear: 0.66, hammer: 0.74, bow: 0.42, staff: 0.56, tome: 0.52, scythe: 0.66, rapier: 0.62, axes: 0.6, fans: 0.58, chakram: 0.48 };
var PO = { fist: 9, sword: 11, great: 21, katana: 11, daggers: 6, spear: 12, hammer: 27, bow: 9, staff: 9, tome: 9, scythe: 17, rapier: 8, axes: 12, fans: 8, chakram: 8 };
var PARRY = 0.26;
var poiseMax = (k, el) => k.boss ? 300 : (el || k.elite ? 130 : 46) * Math.max(0.75, k.rad + 0.45);
var ST = { fist: ["dashPunch", "fistDrop", "upper"], sword: ["stab", "plunge", "bash"], great: ["gsw4", "plungeW", "gsw3"], katana: ["kat3", "plunge", "kat4"], daggers: ["dag3", "plunge", "dag5"], spear: ["spr2", "plungeW", "spr4"], hammer: ["ham1", "plungeW", "ham2"], scythe: ["scy1", "plungeW", "scy4"], rapier: ["rap4", "plunge", "rap5"], axes: ["axe3", "plungeW", "axe4"], fans: ["fan3", "plunge", "fan4"] };
function special(w, k) {
  const L2 = ST[w];
  if (!L2) return null;
  const W2 = WT[w], row = (n) => W2.chain.find((c) => c[0] === n);
  if (k === "dash") {
    const c = row(L2[0]);
    return { an: L2[0], dur: c ? c[1] : 0.6, hit: c ? c[2] : 0.22, arc: Math.max(1.5, c ? c[3] : 1.5), mul: 1.7, lunge: 3.6, po: 1.6 };
  }
  if (k === "air") return { an: L2[1], dur: 0.62, hit: 0.16, arc: 6.3, mul: 2, lunge: 0, po: 2.4, r: 0.5 };
  if (k === "rip") {
    const c = row(L2[2]);
    return { an: L2[2], dur: (c ? c[1] : 0.8) * 0.85, hit: (c ? c[2] : 0.3) * 0.8, arc: Math.max(1.8, c ? c[3] : 1.8), mul: 2.7, lunge: 2.4, po: 3 };
  }
  return null;
}
var liftable = (K3, el) => !!K3 && !K3.boss && K3.rad <= 0.95 && K3.h <= 2.7 && !(el && K3.rad > 0.7);

// server/combat.js
var { ITEMS: ITEMS2, MOBS: MOBS2, WT: WT2 } = data_exports;
var { SKILLS: SKILLS2 } = data2_exports;
var adiff = (a2, b) => {
  let d = (b - a2) % 6.2832;
  if (d > Math.PI) d -= 6.2832;
  if (d < -Math.PI) d += 6.2832;
  return d;
};
var perkOf = (p) => {
  const e = p.c.eq.weapon, it = e && ITEMS2[e.i];
  return it && it.pk || "";
};
var zoneFight = {
  // ---------- стойка врага ----------
  poise(m, p, v) {
    if (m.hp <= 0 || !(v > 0)) return;
    const now = this.S.now;
    if (m.brk > now) return;
    const mx = m.poM = m.poM || poiseMax(m.K, m.elite);
    if (m.poT && now - m.poT > 3) m.po = Math.max(0, (m.po || 0) - (now - m.poT - 3) * mx * 0.14);
    m.poT = now;
    m.po = (m.po || 0) + v * (p && p.cs.b.stun ? 1 + p.cs.b.stun : 1);
    if (m.po >= mx) {
      const t = m.K.boss ? 3 : m.elite || m.K.elite ? 2.2 : 1.5;
      m.po = 0;
      m.poM = mx * (m.K.boss ? 1.22 : 1.1);
      m.brk = now + t;
      m.ef.stun = { t };
      m.wind = null;
      m.cd = Math.max(m.cd, t + 0.3);
      this.castNear(m, 60, { t: "brk", m: m.id, d: t, by: p ? p.id : 0 });
      if (p) this.S.rg(p, "crit");
    }
  },
  poisePct(m) {
    return m.brk > this.S.now ? 100 : Math.round(clamp((m.po || 0) / (m.poM || poiseMax(m.K, m.elite)), 0, 1) * 100);
  },
  // ---------- блок: true — урон отбит полностью, число — сколько осталось ----------
  block(p, m, v, sh) {
    const S3 = this.S, now = S3.now;
    if (!p.gd || p.dead) return v;
    const from = m.x !== void 0 ? Math.atan2(m.x - p.x, m.z - p.z) : p.yaw;
    if (Math.abs(adiff(p.yaw, from)) > 1.9) return v;
    if (now - p.gdT < PARRY + Math.min(0.12, p.lag || 0.05)) {
      p.perfect = now;
      p.rip = now;
      p.pcN = now;
      S3.onBlock(p);
      S3.castSeen(p, { t: "pry", p: p.id, m: m.K ? m.id : void 0, q: m.K ? void 0 : m.id });
      if (perkOf(p) === "bastion") {
        p.sh = Math.max(p.sh || 0, p.cs.hp * 0.1);
        p.shT = now + 6;
        p.dirtyV = 1;
      }
      if (m.K && m.hp > 0) {
        const far = sh === "shot" || sh === "spot";
        if (far) this.hurt(m, p, Math.max(1, Math.round(p.cs.pow * 1.1)), { skill: 1 });
        else {
          const a2 = Math.atan2(m.x - p.x, m.z - p.z);
          if (!m.K.boss) {
            m.kv = [Math.sin(a2) * 5, Math.cos(a2) * 5];
            m.ef.stun = { t: 1.1 };
          }
          m.wind = null;
          m.cd = Math.max(m.cd, m.K.boss ? 1.1 : 1.3);
          this.poise(m, p, m.K.boss ? 75 : 40);
        }
      }
      return true;
    }
    const k = clamp((GD[p.cs.w] || 0.5) + (p.cs.b.guardk || 0), 0, 0.92), cut = v * k;
    S3.onBlock(p);
    S3.send(p, { t: "ev", k: "blk", v: Math.round(cut), c: Math.round(clamp(v / p.cs.hp * 150, 7, 48)), m: m.K ? m.id : void 0 });
    S3.castSeen(p, { t: "fxp", p: p.id, k: "blk" });
    return v - cut;
  },
  // ---------- очередь: вокруг одного героя одновременно бьют не больше двух ----------
  mayHit(m, T, a2) {
    const now = this.S.now, L2 = T.tok = (T.tok || []).filter((q) => q.t > now && q.m !== m.id);
    if (m.K.boss) {
      T.bossT = now;
      return true;
    }
    const far = a2[0] === "shot" || a2[0] === "spot", G = T.gap = T.gap || {}, k = far ? "f" : "n", lv = T.c.lvl, boss = now - (T.bossT || -99) < 6;
    if (now < (G[k] || 0)) return false;
    const n = L2.filter((q) => q.far === far).length, mx = far || boss || lv < 12 ? 1 : 2;
    if (n >= mx) return false;
    L2.push({ m: m.id, far, t: now + a2[3] + (far ? 0.9 : 0.45) });
    G[k] = now + (boss ? 1.6 : far ? 1.5 : lv < 12 ? 1.15 : 0.85);
    return true;
  },
  // ждёт очереди: ходит кругом, лицом к герою
  circle(m, T, dx, dz, d, v, dt) {
    if (m.sdT === void 0 || m.sdT <= 0) {
      m.sdT = rnd(1.2, 3);
      m.sd = Math.random() < 0.5 ? 1 : -1;
      if (Math.random() < 0.25) m.sd = 0;
    }
    m.sdT -= dt;
    const want = (m.K.far || 1.9) + m.K.rad + m.id % 3 * 0.35, a2 = Math.atan2(dx, dz);
    let ma = a2 + (m.sd || 0) * 1.45, sp = v * 0.42 * Math.abs(m.sd || 0);
    if (d > want + 1) {
      ma = a2;
      sp = v;
    } else if (m.K.far && d < want - 0.7) {
      ma = a2 + Math.PI - (m.sd || 0) * 0.5;
      sp = v * 0.5;
    }
    if (sp > 0.1) {
      if (!this.move(m, ma, sp * dt, dt)) m.sd = -(m.sd || 1);
    } else m.spd = 0;
    m.yaw += adiff(m.yaw, a2) * Math.min(1, dt * 9);
    m.stt = m.spd > 0.3 ? 1 : 0;
  },
  // ---------- «Драконий вихрь»: врага держат за ногу ----------
  heldTick(m, dt) {
    const h = m.held, p = h.p, now = this.S.now;
    if (p.dead || p.zone !== this || m.hp <= 0) {
      m.held = null;
      return;
    }
    h.t += dt;
    const k = clamp(h.t / 0.5, 0, 1), a2 = p.yaw;
    m.stt = 3;
    m.spd = 0;
    m.wind = null;
    m.x += (p.x + Math.sin(a2) * 1.7 - m.x) * k;
    m.z += (p.z + Math.cos(a2) * 1.7 - m.z) * k;
    if (h.t < h.T) return;
    m.held = null;
    const y = h.y ?? p.yaw;
    let q = 0;
    while (q < h.thr && freeAt(this.world, p.x + Math.sin(y) * (q + 1.4), p.z + Math.cos(y) * (q + 1.4))) q += 0.5;
    m.x = p.x + Math.sin(y) * (q + 1);
    m.z = p.z + Math.cos(y) * (q + 1);
    if (!freeAt(this.world, m.x, m.z)) {
      m.x = p.x;
      m.z = p.z;
    }
    const fl = 0.35 + q * 0.055;
    this.castNear(m, 70, { t: "thr", m: m.id, p: p.id, x: +m.x.toFixed(2), z: +m.z.toFixed(2), y: +y.toFixed(2), w: +fl.toFixed(2) });
    m.ef.stun = { t: fl + 1 };
    this.fx.push({ t: 0, fn: (f) => {
      if (f.t < fl) return false;
      const s2 = h.s;
      if (m.hp > 0) {
        this.S.land(p, m, s2.mul2, { sk: s2, po: 40 });
        if (m.hp > 0) this.hurt(m, p, Math.max(1, Math.round(Math.min(m.hpMax * s2.hpk, p.cs.pow * 8))), { skill: s2 });
      }
      for (const o of this.mobs.values()) if (o !== m && o.hp > 0 && d2(o, m) < 2.6 + o.K.rad) this.S.land(p, o, s2.mul2 * 0.6, { sk: s2, kb: 6, po: 30 });
      return true;
    } });
    void now;
  }
};
var serverFight = {
  // блок нажали или отпустили
  m_gd(p, m) {
    const now = this.now;
    if (p.dead) return;
    if (m.on) {
      const spam = now - (p.gdE || -9) < 0.3 && now - (p.pcN || -9) > 0.6;
      p.gd = 1;
      p.gdT = spam ? -9 : now;
      p.lag = clamp((+m.l || 0) / 1e3 * 0.6, 0, 0.12);
    } else {
      p.gd = 0;
      p.gdE = now;
    }
  },
  // свойства оружия
  perks(p, m, V, o) {
    const k = perkOf(p);
    if (!k || o.pk || !m.K) return;
    const Z2 = p.zone, now = this.now, pow = p.cs.W.mag ? p.cs.mpow : p.cs.pow, say = (L2, q = {}) => Z2.castNear(p, 60, Object.assign({ t: "pk", k, p: p.id, m: L2.map((x) => x.id) }, q)), near2 = (r, n, at = m, not = m) => [...Z2.mobs.values()].filter((x) => x !== not && x.hp > 0 && d2(x, at) < r).sort((a2, b) => d2(a2, at) - d2(b, at)).slice(0, n), hit = (L2, mul) => {
      for (const x of L2) this.land(p, x, mul, { pk: 1, po: 4 });
    };
    if (o.sk) {
      if (k === "drain" && m.hp <= 0) this.heal(p, p, p.cs.hp * 0.06, 1);
      if (k === "venom" && o.cr && m.hp > 0) m.ef.poison = { t: 5, k: pow * 0.18, by: p, n: 1 };
      return;
    }
    if (k === "spark") {
      p.pkN = (p.pkN || 0) + 1;
      if (p.pkN % 6 === 0) {
        const L2 = [m, ...near2(6, 2)].filter((x) => x.hp > 0);
        if (L2.length) {
          say(L2);
          hit(L2, 0.55);
        }
      }
    } else if (k === "echo") {
      p.pkN = (p.pkN || 0) + 1;
      if (p.pkN % 5 === 0 && m.hp > 0) {
        say([m]);
        hit([m], 0.5);
      }
    } else if (k === "frost") {
      if (o.fin && m.hp > 0) {
        m.ef.slow = { t: 3.5 };
        say([m]);
      }
    } else if (k === "ember") {
      if (o.fin && m.hp > 0) {
        m.ef.burn = { t: 4, k: pow * 0.2, by: p, n: 1 };
        say([m]);
      }
    } else if (k === "venom") {
      if (o.cr && m.hp > 0) {
        m.ef.poison = { t: 5, k: pow * 0.18, by: p, n: 1 };
        say([m]);
      }
    } else if (k === "drain") {
      if (m.hp <= 0) {
        this.heal(p, p, p.cs.hp * 0.06, 1);
        say([m]);
      }
    } else if (k === "quake") {
      if (o.ch && now - (p.pkT || 0) > 0.4) {
        p.pkT = now;
        const L2 = near2(4.4, 8, p, m);
        say(L2);
        hit(L2, 0.7);
      }
    } else if (k === "gale") {
      if (o.fin && now - (p.pkT || 0) > 0.4) {
        p.pkT = now;
        const sx = Math.sin(p.yaw), cz = Math.cos(p.yaw), L2 = [...Z2.mobs.values()].filter((x) => {
          if (x.hp <= 0 || x === m) return false;
          const dx = x.x - p.x, dz = x.z - p.z, f = dx * sx + dz * cz;
          return f > 0 && f < 9.5 && Math.abs(dx * cz - dz * sx) < 1.1 + x.K.rad;
        }).slice(0, 6);
        say(L2, { y: +p.yaw.toFixed(2) });
        hit(L2, 0.6);
      }
    } else if (k === "star") {
      if (o.cr && Math.random() < 0.3 && now - (p.pkT || 0) > 0.5 && m.hp > 0) {
        p.pkT = now;
        const L2 = [m, ...near2(2.6, 4)];
        say(L2, { x: +m.x.toFixed(1), z: +m.z.toFixed(1) });
        Z2.fx.push({ t: 0, fn: (f) => {
          if (f.t < 0.42) return false;
          hit(L2.filter((x) => x.hp > 0), 0.8);
          return true;
        } });
      }
    }
  },
  perkK(p, m) {
    const k = perkOf(p);
    return k === "hunt" && m.brk > this.now ? 0.25 : k === "blood" ? 0.3 * (1 - p.hp / p.cs.hp) : 0;
  },
  // особые удары: с бега, с воздуха, ответный
  m_spa(p, m) {
    if (p.dead || p.zone.type === void 0) return;
    const k = String(m.k), W2 = p.cs.W, A3 = special(p.cs.w, k);
    if (!A3 || this.now - p.atkT < 0.22) return;
    if (k === "rip") {
      if (this.now - (p.rip || -9) > 2.2) return;
      p.rip = 0;
    }
    if (k === "dash" && this.now - (p.dsT || -9) < 1.2) return;
    if (k === "dash") p.dsT = this.now;
    p.atkT = this.now;
    const r = W2.r + (A3.r || 0) + 0.5;
    for (const q of this.mobsOf(p, m.m, r)) this.land(p, q, A3.mul, { kb: k === "rip" ? 6 : 3, fin: 1, po: (PO[p.cs.w] || 9) * A3.po, crit: k === "rip" ? 0.35 : 0, leech: W2.leech });
    for (const q of this.plsOf(p, m.p, r)) this.hitP(p, q, A3.mul, { fin: 1 });
  },
  // захват
  grab(p, s2, cid, m) {
    const Z2 = p.zone, q = Z2.mobs.get(m.g | 0);
    if (!q || q.hp <= 0 || q.held || !liftable(q.K, q.elite) || d2(p, q) > 7) return 0;
    q.held = { p, t: 0, T: s2.hold + 0.3, thr: s2.thr, s: s2, cid };
    q.ef.stun = { t: s2.hold + 1 };
    q.wind = null;
    q.thr.set(p, (q.thr.get(p) || 0) + 5);
    if (q.st === "idle") q.st = "chase";
    p.inv = Math.max(p.inv || 0, this.now + s2.hold + 0.2);
    return q.id;
  },
  m_thr(p, m) {
    for (const q of p.zone.mobs.values()) if (q.held && q.held.p === p) {
      q.held.y = +m.y || 0;
      q.held.t = Math.max(q.held.t, q.held.T - 0.03);
    }
  },
  // ---------- «Адаптация» ----------
  m_copy(p, m) {
    const c = p.c, now = this.now;
    if (c.cls !== "genius" || p.dead) return;
    const w = String(m.k), j = w.lastIndexOf("."), k = w.slice(0, j), id = adaptOf(k, +w.slice(j + 1) | 0);
    if (!id) return;
    if ((c.kn || []).includes(id)) return this.self(p, "kn", "cp");
    const sh = (p.zone.shown || {})[w];
    if (!(sh && now - sh[0] < 25 && Math.hypot(sh[1] - p.x, sh[2] - p.z) < 70)) return this.send(p, { t: "cpno", id });
    const e = this.cpLeft(p);
    if (e > 0) return this.send(p, { t: "cpno", id, s: Math.ceil(e) });
    p.cpT.push(now);
    this.learnAd(p, id);
  },
  cpLeft(p) {
    const now = this.now;
    p.cpT = (p.cpT || []).filter((t) => now - t < 60);
    return p.cpT.length >= 3 ? 60 - (now - p.cpT[0]) : 0;
  },
  learnAd(p, id, mute2) {
    const c = p.c;
    c.kn = c.kn || [];
    c.cp = c.cp || [null, null, null];
    if (c.kn.includes(id)) return;
    c.kn.push(id);
    const j = c.cp.indexOf(null);
    if (j >= 0) c.cp[j] = id;
    if (mute2) return;
    this.self(p, "kn", "cp");
    this.send(p, { t: "adn", id, j });
    this.castSeen(p, { t: "fxp", p: p.id, k: "adapt" });
  },
  // приём без отката, маны и расплаты: «Зеркало», «Собственный почерк», «Гений»
  freeAd(p, s2, use3) {
    const now = this.now;
    if (s2.ty !== "ad") return 0;
    const L2 = p.frL = (p.frL || []).filter((q) => q.t > now), i = L2.findIndex((q) => q.id === s2.ad);
    if (i >= 0) {
      const k = L2[i].k;
      if (use3) L2.splice(i, 1);
      return k;
    }
    return p.gen > now ? 1 : 0;
  },
  // собственные навыки «Гения адаптации»
  castGen(p, s2, now, m) {
    const c = p.c, Z2 = p.zone;
    if (s2.gen) {
      p.gen = now + s2.t;
      for (const k in p.cdT) if (k.startsWith("ad_")) p.cdT[k].t = 0;
      this.send(p, { t: "gen", d: s2.t });
    }
    if (s2.ty === "study") {
      const q = Z2.mobs.get(m.g | 0);
      if (!q || q.hp <= 0 || d2(q, p) > s2.L + 4) return;
      q.ef.known = { t: s2.t, by: p, k: s2.know, c: s2.kcrit };
      Z2.castNear(q, 60, { t: "known", m: q.id, d: s2.t, by: p.id });
      const L2 = q.K.atk.map((a2, i) => adaptOf(q.kind, i)).filter((id) => id && !(c.kn || []).includes(id));
      for (const id of q.K.boss ? L2.slice(0, 1) : L2) this.learnAd(p, id);
    }
    if (s2.ty === "mirror") p.mir = { t: now + s2.t, k: s2.k };
    if (s2.ty === "weak") {
      p.tpT = now + 1.6;
      p.inv = now + 0.45;
      for (const id of c.cp || []) if (id && p.cdT["ad_" + id]) p.cdT["ad_" + id].t = 0;
      this.send(p, { t: "cdad" });
    }
    if (s2.ty === "sign") {
      for (const id of c.cp || []) if (id) (p.frL = p.frL || []).push({ id, k: s2.k, t: now + 9 });
    }
  },
  // чужой удар в «Зеркало»: мимо, и тут же обратно
  mirrored(p, m, wi) {
    const now = this.now, M3 = p.mir;
    if (!M3 || M3.t < now) return false;
    p.mir = null;
    p.inv = now + 1.1;
    const id = m.K && adaptOf(m.kind, wi);
    if (id) {
      this.learnAd(p, id);
      (p.frL = p.frL || []).push({ id, k: M3.k, t: now + 3 });
    }
    if (m.K && !m.K.boss) {
      m.ef.stun = { t: 1 };
      m.wind = null;
    }
    this.castSeen(p, { t: "mirr", p: p.id, m: m.id, id: id || void 0 });
    this.rg(p, "dodge");
    return true;
  },
  // скопированный приём: что происходит с самим героем
  castAd(p, s2, now) {
    if (s2.halt) this.haltAt(p, s2.r, s2.halt);
    if (s2.inv) p.inv = now + s2.inv;
    if (s2.D || s2.L) p.tpT = now + 1.6 + (s2.T || 0);
    if (s2.sure) p.sure = now + 14;
    if (s2.shield) {
      p.sh = Math.max(p.sh || 0, p.cs.hp * s2.shield);
      p.shT = now + (s2.t || 4);
      p.dirtyV = 1;
    }
    if (s2.buff) {
      if (s2.lag) p.zone.fx.push({ t: 0, fn: (f) => {
        if (f.t < s2.lag) return false;
        if (!p.dead) this.buff(p, s2.buff, s2.t, s2.id, p);
        return true;
      } });
      else this.buff(p, s2.buff, s2.t, s2.id, p);
    }
    if (s2.heal) {
      const n = s2.hn || 1;
      let i = 0;
      p.zone.fx.push({ t: 0, fn: (f) => {
        if (p.dead) return true;
        if (f.t < 0.4 + i * (s2.dt || 0)) return false;
        i++;
        this.heal(p, p, p.cs.hp * s2.heal * p.cs.heal, 1);
        return i >= n;
      } });
    }
    if (s2.lost) {
      p.inv = now + 0.6;
      this.send(p, { t: "hide", d: s2.lost });
      for (const q of p.zone.mobs.values()) if (q.hp > 0 && d2(q, p) < 30) {
        q.ef.peace = { t: q.K.boss ? s2.lost * 0.7 : s2.lost, by: p };
        q.wind = null;
      }
    }
  },
  // насколько сильнее очередной удар: расстояние, толпа, раны, серия
  adK(p, q, s2, n, N2) {
    let k = 1;
    if (s2.grow) k *= 1 + s2.grow * n;
    if (s2.far) k *= 1 + Math.min(0.75, s2.far * d2(p, q));
    if (s2.crowd) k *= 1 + Math.min(0.6, s2.crowd * Math.max(0, N2 - 1));
    if (s2.low) k *= 1 + s2.low * (1 - p.hp / p.cs.hp);
    if (s2.hurtk && q.ef && q.ef.bleed) k *= 1 + s2.hurtk;
    if (s2.coldk && q.ef && (q.ef.slow || q.ef.root)) k *= 1 + s2.coldk;
    return k;
  },
  m_cpset(p, m) {
    const c = p.c, j = clamp(m.j | 0, 0, 2);
    if (!c.kn || !c.kn.includes(m.id) || !ADA[m.id]) return;
    c.cp = c.cp || [null, null, null];
    const o = c.cp.indexOf(m.id);
    if (o >= 0) c.cp[o] = c.cp[j];
    c.cp[j] = m.id;
    this.self(p, "kn", "cp");
  },
  // время вокруг почти встаёт, пока герой выбирает
  m_halt(p, m) {
    if (p.c.cls !== "genius" || p.dead) return;
    const now = this.now;
    if (!m.on) {
      for (const q of p.zone.mobs.values()) if (q.ef.halt && q.ef.halt.by === p) delete q.ef.halt;
      p.inv = Math.min(p.inv || 0, now + 0.15);
      p.castSeenHalt && this.castSeen(p, { t: "halt", p: p.id, on: 0 });
      p.castSeenHalt = 0;
      return;
    }
    if (now < (p.haltT || 0)) return this.send(p, { t: "halt", p: p.id, no: 1 });
    p.haltT = now + 9;
    this.haltAt(p, 14, 2.6);
    p.inv = now + 2.6;
    p.castSeenHalt = 1;
    this.castSeen(p, { t: "halt", p: p.id, on: 1, d: 2.6 });
  },
  haltAt(p, r, t) {
    for (const q of p.zone.mobs.values()) if (q.hp > 0 && d2(q, p) < r) q.ef.halt = { t: q.K.boss ? t * 0.6 : t, by: p };
  }
};

// server/diff.js
var rnd2 = (a2 = 1, b) => b === void 0 ? Math.random() * a2 : a2 + Math.random() * (b - a2);
var d22 = (a2, b) => Math.hypot(a2.x - b.x, a2.z - b.z);
var lerp = (a2, b, k) => a2 + (b - a2) * k;
var EASY = { mob: 1, hp: 0.9, cnt: 1, boss: 1, bhp: 1, capM: 0.1, capE: 0.13, capB: 0.14, crowd: 0.13, cmin: 0.5, graze: 0.45, wind: 1, rest: 1, ph: [0.5], aff: 0, baff: 0, combo: 0, rain: 0 };
var NORM = { mob: 1.5, hp: 1.4, cnt: 1.3, boss: 1.7, bhp: 1.85, capM: 0.15, capE: 0.2, capB: 0.24, crowd: 0.08, cmin: 0.62, graze: 0.7, wind: 0.95, rest: 0.85, ph: [0.66, 0.33], aff: 1, baff: 0, combo: 0.3, rain: 0 };
var HARD = { mob: 1.9, hp: 1.8, cnt: 1.5, boss: 2.1, bhp: 2.3, capM: 0.18, capE: 0.27, capB: 0.34, crowd: 0.07, cmin: 0.65, graze: 0.75, wind: 0.85, rest: 0.75, ph: [0.75, 0.5, 0.25], aff: 3, baff: 2, combo: 0.5, rain: 1 };
var mix = (A3, B2, k) => {
  const o = {};
  for (const q in B2) o[q] = Array.isArray(B2[q]) ? k > 0.5 ? B2[q] : A3[q] : ["aff", "baff", "rain"].includes(q) ? k > 0.5 ? B2[q] : A3[q] : lerp(A3[q], B2[q], k);
  return o;
};
var difOf = (Z2) => Z2.hard ? mix(NORM, HARD, Math.max(0, Math.min(1, (Z2.lv - 4) / 10))) : mix(EASY, NORM, Math.max(0, Math.min(1, (Z2.lv - 4) / 8)));
var difTower = (f) => f <= 20 ? mix(EASY, NORM, Math.max(0, (f - 5) / 15)) : mix(NORM, HARD, Math.min(1, (f - 20) / 20));
var KEYS = Object.keys(AFF);
var zoneDiff = {
  affix(m, n, not = []) {
    const L2 = KEYS.filter((k) => !not.includes(k));
    m.af = m.af || {};
    for (let i = 0; i < n && L2.length; i++) m.af[L2.splice(Math.floor(Math.random() * L2.length), 1)[0]] = 1;
    m.name = m.K.n + " \xB7 " + Object.keys(m.af).map((k) => AFF[k].n).join(", ");
  },
  // волна: часть сразу, остальные подходят, когда первых поубавилось
  fillHard(s2) {
    const I = this.I, Q2 = this.dif = this.dif || difOf(this), n = this.partyN(), k = 1 + (n - 1) * 0.34, L2 = [];
    this.go = 1;
    const lv = this.lv;
    for (const [m, c] of s2.m) {
      const b = MOBS[m].boss, cnt = b || MOBS[m].elite ? c : Math.round(c * (1 + (n - 1) * 0.25) * Q2.cnt);
      for (let i = 0; i < cnt; i++) L2.push(m);
    }
    const el = L2.filter((m) => MOBS[m].elite || MOBS[m].boss), ord = L2.filter((m) => !MOBS[m].elite && !MOBS[m].boss).sort(() => Math.random() - 0.5), first = ord.length > 6 && !s2.pts ? Math.ceil(ord.length * 0.6) : ord.length, now = [...el, ...ord.slice(0, first)];
    this.res = ord.slice(first);
    let af = Q2.aff;
    for (const m of now) {
      const q = this.instMob(m, s2, Q2, k, n, lv);
      if (af > 0 && !MOBS[m].boss) {
        af--;
        q.elite = q.elite || !MOBS[m].elite;
        if (!MOBS[m].elite) {
          q.hpMax = Math.round(q.hpMax * 1.7);
          q.hp = q.hpMax;
          q.dmg *= 1.15;
        }
        this.affix(q, this.hard ? 2 : 1);
      }
    }
    this.spread(s2, [...this.mobs.values()].filter((m) => m.inst && !m.K.boss));
    this.hunt(s2);
    if (s2.pts) this.res = [];
    this.resN = Math.max(2, Math.ceil(now.length * 0.4));
    if (s2.boss) {
      const q = this.spawn(s2.boss, lv + 1, s2.at[0], s2.at[1], { r: 0.5, scale: (1 + (n - 1) * 0.66) * Q2.bhp, dk: Q2.boss, inst: 1, noscale: 1 });
      q.yaw = 0;
      q.ph = 0;
      this.bossId = q.id;
      if (Q2.baff) this.affix(q, Q2.baff, ["split", "boom"]);
    }
  },
  instMob(m, s2, Q2, k, n, lv, w = 1) {
    const b = MOBS[m].boss, q = this.spawn(m, lv, s2.at[0], s2.at[1], { r: s2.r || 5, scale: (b ? (1 + (n - 1) * 0.66) * Q2.bhp : k * Q2.hp) * w, dk: b ? Q2.boss : Q2.mob, inst: 1, noscale: 1 });
    q.wr = 3;
    if (b) q.ph = 0;
    return q;
  },
  diffTick(dt) {
    const Q2 = this.dif, s2 = this.cur;
    if (!Q2 || !s2 || !this.go) return;
    let n = 0, B2 = null;
    for (const m of this.mobs.values()) if (m.inst && m.hp > 0) {
      n++;
      if (m.K.boss) B2 = m;
    }
    if (this.res && this.res.length && n <= this.resN) {
      const L2 = this.res;
      this.res = [];
      const pn = this.partyN(), k = 1 + (pn - 1) * 0.34, T = [...this.players].find((p) => !p.dead);
      for (const m of L2) {
        const q = this.instMob(m, s2, Q2, k, pn, this.lv);
        if (T) {
          q.thr.set(T, 1);
          q.st = "chase";
        }
      }
      this.cast({ t: "wave", n: L2.length });
    }
    if (B2 && Q2.rain && B2.ph >= Q2.ph.length - 1) {
      this.rnT = (this.rnT ?? 2) - dt;
      if (this.rnT <= 0) {
        this.rnT = rnd2(3.4, 4.6);
        for (const p of this.players) if (!p.dead && d22(p, B2) < 40) {
          this.danger(B2, p.x + rnd2(-0.6, 0.6), p.z + rnd2(-0.6, 0.6), 2.1, 1.05, 0.8);
          const a2 = rnd2(6.28), l = rnd2(3, 5.5);
          this.danger(B2, p.x + Math.sin(a2) * l, p.z + Math.cos(a2) * l, 2.1, 1.25, 0.8);
        }
      }
    }
  },
  // опасное место: видно заранее, потом бьёт
  danger(m, x, z, r, T, k) {
    this.castNear({ x, z }, 60, { t: "dz", x: +x.toFixed(1), z: +z.toFixed(1), r, d: T, m: m.id, k: m.kind });
    this.fx.push({ t: 0, fn: (f) => {
      if (f.t < T) return false;
      for (const p of this.players) if (!p.dead && Math.hypot(p.x - x, p.z - z) < r + 0.2) this.hitPlayer(p, m, m.dmg * k, "circle", -1);
      return true;
    } });
  },
  // босс потерял очередную часть здоровья
  phase(m) {
    const Q2 = this.dif;
    if (!Q2 || m.ph === void 0 || m.hp <= 0) return;
    const h = m.hp / m.hpMax;
    if (m.ph >= Q2.ph.length || h > Q2.ph[m.ph]) return;
    m.ph++;
    m.wind = null;
    m.cd = 1.5;
    m.ef.imm = { t: 6 };
    delete m.ef.stun;
    delete m.ef.root;
    this.cast({ t: "phase", m: m.id, i: m.ph, n: Q2.ph.length });
    this.danger(m, m.x, m.z, this.hard ? 6.5 : 5, 1.25, 1.5);
    const seen = /* @__PURE__ */ new Set();
    for (const s2 of this.I.st || []) for (const [k] of s2.m) if (!MOBS[k].elite && !MOBS[k].boss) seen.add(k);
    const L2 = [...seen], pn = this.partyN(), al = [...this.mobs.values()].filter((q) => q.owner === m.id && q.hp > 0).length, c = Math.min((this.hard ? 3 : 2) + pn - 1, 5 + pn - al);
    if (L2.length) for (let i = 0; i < c; i++) {
      const q = this.instMob(L2[Math.floor(Math.random() * L2.length)], { at: [m.x, m.z], r: 5 }, Q2, 1 + (pn - 1) * 0.3, pn, this.lv, 0.6), T = this.target(m);
      q.owner = m.id;
      q.noLoot = 1;
      if (T) {
        q.thr.set(T, 5);
        q.st = "chase";
      }
    }
  }
};

// src/net/ldata.js
var LANDS = {
  n_coast: {
    n: "\u0421\u043E\u043B\u0451\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",
    lv: 10,
    tele: { n: "\u0421\u043E\u043B\u0451\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433: \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C", lv: 9, c: 12, at: [-46, 34] },
    safe: [[-50, 36, 25]],
    box: [-128, -126, 128, 100],
    env: "coast",
    music: "net_field",
    amb: { wind: 0.4, birds: 0.35 },
    gates: [[0, -108, "coastA", "\u0414\u043E\u0440\u043E\u0433\u0430 \u043A \u0421\u0442\u0430\u0440\u043E\u0439 \u0440\u043E\u0449\u0435"]],
    reg: [["\u0420\u044B\u0431\u0430\u0446\u043A\u0430\u044F \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C", -76, 10, -24, 62, 0], ["\u041A\u0440\u0430\u0431\u044C\u0438 \u043E\u0442\u043C\u0435\u043B\u0438", -24, 24, 44, 90, 10], ["\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439", 44, 10, 124, 92, 13], ["\u041C\u0430\u044F\u0447\u043D\u044B\u0439 \u043C\u044B\u0441", -124, 0, -76, 90, 12], ["\u0421\u043E\u043B\u0451\u043D\u044B\u0435 \u0445\u043E\u043B\u043C\u044B", -124, -60, 20, 10, 11], ["\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u0447\u044C\u044F \u0431\u0443\u0445\u0442\u0430", 20, -70, 124, 10, 15], ["\u0414\u043E\u0440\u043E\u0433\u0430 \u043A \u043C\u043E\u0440\u044E", -124, -124, 124, -60, 9]],
    spawns: [["crab", 10, 12, 8, 46, 15, 7], ["crab", 11, 13, 30, 52, 12, 6], ["slime", 9, 10, -30, -84, 14, 5], ["wolf", 9, 11, 34, -88, 15, 6], ["bslime", 10, 12, -64, -24, 14, 5], ["jelly", 11, 13, -96, 44, 14, 6], ["jelly", 13, 15, 84, 58, 12, 5], ["mandr", 10, 12, -20, -30, 16, 6], ["pirate", 14, 16, 66, -20, 13, 6], ["pirateA", 14, 16, 74, -28, 11, 3], ["pirate", 15, 17, 98, -8, 11, 5], ["pirateA", 15, 17, 94, 6, 9, 3], ["crab", 13, 15, 68, 44, 13, 6], ["ecrab", 15, 15, 104, 40, 6, 1], ["pirateB", 17, 17, 88, -34, 5, 1], ["bat", 11, 13, -100, -20, 12, 5], ["mimic", 14, 14, 112, 24, 4, 1]],
    nodes: [["h_mint", -40, -60, 34, 6], ["h_grass", 30, -60, 34, 7], ["o_iron", 90, -60, 24, 6], ["o_copper", -90, -50, 24, 5], ["h_moon", -96, 30, 18, 4], ["m_shell", 20, 48, 30, 9], ["m_shell", 80, 48, 22, 6]]
  },
  n_frost: {
    n: "\u0411\u0435\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B",
    lv: 20,
    tele: { n: "\u0411\u0435\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B: \u0441\u0442\u043E\u044F\u043D\u043A\u0430", lv: 19, c: 30, at: [0, 96] },
    safe: [[0, 98, 20]],
    box: [-124, -126, 124, 118],
    env: "frost",
    music: "mystic2",
    amb: { wind: 0.8 },
    gates: [[0, 113, "frostA", "\u0422\u0440\u043E\u043F\u0430 \u0432 \u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0439 \u043B\u0435\u0441"]],
    reg: [["\u0421\u0442\u043E\u044F\u043D\u043A\u0430 \u043F\u043E\u0433\u043E\u043D\u0449\u0438\u043A\u043E\u0432", -26, 74, 26, 120, 0], ["\u0417\u0430\u043C\u0451\u0440\u0437\u0448\u0435\u0435 \u043E\u0437\u0435\u0440\u043E", -84, -4, -16, 54, 21], ["\u0415\u043B\u043E\u0432\u044B\u0439 \u0440\u0430\u0441\u043F\u0430\u0434\u043E\u043A", 16, -10, 122, 76, 21], ["\u0412\u043E\u043B\u0447\u0438\u0439 \u0441\u043A\u043B\u043E\u043D", -122, -70, -16, -4, 23], ["\u041F\u043E\u043B\u0435 \u043B\u0435\u0434\u044F\u043D\u044B\u0445 \u0433\u043B\u044B\u0431", 16, -74, 122, -10, 25], ["\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u0430\u0441\u0442\u044C", -60, -124, 60, -70, 27]],
    spawns: [["iwolf", 20, 22, 34, 58, 15, 6], ["iwolf", 22, 24, -70, -30, 16, 7], ["iwolf", 23, 25, -94, -50, 14, 6], ["fwisp", 21, 23, -48, 26, 17, 7], ["igolem", 23, 25, 62, -34, 14, 4], ["igolem", 25, 27, 92, -50, 13, 4], ["treant", 21, 23, 78, 40, 15, 5], ["yeti", 24, 26, 34, -58, 14, 4], ["yeti", 26, 28, -34, -84, 13, 4], ["fwisp", 25, 27, 26, -92, 13, 6], ["knight", 25, 27, 70, 4, 12, 4], ["swolf", 21, 23, -86, 68, 14, 6], ["eyeti", 27, 27, -92, -92, 6, 1], ["mimic", 24, 24, 104, 62, 4, 1]],
    nodes: [["h_moon", -50, 60, 26, 5], ["h_ice", -48, 26, 28, 7], ["h_ice", 0, -80, 34, 6], ["o_silver", 80, -30, 26, 7], ["o_rune", 60, -60, 26, 5], ["o_rune", -90, -80, 18, 3]]
  },
  n_sand: {
    n: "\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u043F\u0435\u0441\u043A\u0438",
    lv: 28,
    tele: { n: "\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u043F\u0435\u0441\u043A\u0438: \u0448\u0430\u0442\u0440\u044B", lv: 27, c: 50, at: [0, 98] },
    safe: [[0, 100, 20]],
    box: [-126, -126, 126, 120],
    env: "sand",
    music: "war",
    amb: { wind: 0.7 },
    gates: [[0, 114, "sandA", "\u0422\u0440\u043E\u043F\u0430 \u043A \u0422\u0438\u0445\u043E\u043C\u0443 \u0414\u043E\u043B\u0443"]],
    reg: [["\u0428\u0430\u0442\u0440\u044B \u043A\u043E\u0447\u0435\u0432\u043D\u0438\u043A\u043E\u0432", -26, 78, 26, 122, 0], ["\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0433\u043B\u0430\u0437", -92, 4, -28, 60, 28], ["\u041A\u043E\u0441\u0442\u044F\u043D\u0430\u044F \u0433\u0440\u044F\u0434\u0430", 26, 0, 124, 76, 30], ["\u0421\u043A\u043E\u0440\u043F\u0438\u043E\u043D\u044C\u0435 \u0434\u043D\u043E", -124, -66, -20, 4, 32], ["\u0410\u043B\u043B\u0435\u044F \u0441\u0442\u043E\u043B\u043F\u043E\u0432", -20, -86, 24, 0, 33], ["\u0421\u0442\u0430\u043D \u0420\u044B\u0436\u0435\u0433\u043E \u0412\u0435\u0442\u0440\u0430", 24, -86, 124, 0, 34], ["\u0423\u0441\u044B\u043F\u0430\u043B\u044C\u043D\u0438\u0446\u0430", -50, -124, 50, -86, 37]],
    spawns: [["worm", 34, 36, 40, 80, 8, 1], ["worm", 35, 37, 88, -72, 8, 1], ["worm", 34, 36, -104, 20, 8, 1], ["ant", 36, 38, -84, -66, 12, 6], ["antA", 36, 38, -96, -36, 9, 3], ["scorp", 28, 30, 40, 52, 16, 6], ["scorp", 31, 33, -70, -26, 17, 7], ["scorp", 33, 35, -92, -48, 13, 6], ["sgolem", 30, 32, 84, 36, 15, 4], ["nomad", 29, 31, -66, 60, 12, 5], ["nomad", 33, 35, 66, -40, 13, 6], ["nomadA", 33, 35, 76, -50, 11, 4], ["mummy", 33, 35, 0, -30, 13, 6], ["mummy", 35, 37, 4, -66, 14, 7], ["imp", 32, 34, 100, -10, 13, 6], ["sgolem", 36, 38, -40, -96, 13, 4], ["mummy", 37, 39, 34, -100, 12, 6], ["escorp", 36, 36, -104, -72, 6, 1], ["nomadB", 36, 36, 92, -66, 5, 1], ["mimic", 34, 34, 112, 66, 4, 1]],
    nodes: [["h_blood", -58, 30, 24, 6], ["h_mint", -62, 34, 18, 5], ["h_sun", 40, 30, 46, 8], ["h_sun", -50, -50, 40, 6], ["o_rune", 84, 50, 26, 6], ["o_sun", 60, -60, 30, 5], ["o_sun", -70, -80, 26, 4]]
  }
};
var ROADS = { coastA: { z: "n_coast", at: [0, -100], from: [-143, -138], back: [-137, -138], n: "\u0414\u043E\u0440\u043E\u0433\u0430 \u043A \u0421\u043E\u043B\u0451\u043D\u043E\u043C\u0443 \u0431\u0435\u0440\u0435\u0433\u0443", n2: "\u0421\u0442\u0430\u0440\u0430\u044F \u0440\u043E\u0449\u0430", lv: 9 }, frostA: { z: "n_frost", at: [0, 104], from: [96, -305], back: [96, -300], n: "\u0422\u0440\u043E\u043F\u0430 \u043D\u0430 \u0411\u0435\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B", n2: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0439 \u043B\u0435\u0441", lv: 19 }, sandA: { z: "n_sand", at: [0, 106], from: [146, -196], back: [140, -196], n: "\u0422\u0440\u043E\u043F\u0430 \u0432 \u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u043F\u0435\u0441\u043A\u0438", n2: "\u0422\u0438\u0445\u0438\u0439 \u0414\u043E\u043B", lv: 27 } };
var landSafe = (w, x, z) => {
  const L2 = LANDS[w];
  return !!L2 && L2.safe.some((s2) => Math.hypot(x - s2[0], z - s2[1]) < s2[2]);
};
var safeAt = (w, x, z) => w === "arkanum" ? z > -63 && Math.abs(x) < 64 || Math.hypot(x + 98, z + 196) < 24 || Math.hypot(x - 150, z + 226) < 16 : landSafe(w, x, z);
var TELE = { market: { z: "n_market", at: null, lv: 1, n: "\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u044B\u043D\u043E\u043A" }, city: { z: "arkanum", at: [0, 16], lv: 1, n: "\u041D\u0438\u0440\u043C\u0430\u0442, \u043F\u043B\u043E\u0449\u0430\u0434\u044C" }, gate: { z: "arkanum", at: [0, -60], lv: 1, n: "\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430" }, village: { z: "arkanum", at: [-99, -186], lv: 5, c: 8, n: "\u0414\u0435\u0440\u0435\u0432\u043D\u044F \u0443 \u0434\u043E\u0440\u043E\u0433\u0438" }, swamp: { z: "arkanum", at: [7, -170], lv: 7, c: 8, n: "\u0411\u043E\u043B\u043E\u0442\u0430" }, road: { z: "arkanum", at: [84, -152], lv: 12, c: 15, n: "\u0420\u0430\u0437\u0431\u043E\u0439\u043D\u0438\u0447\u0438\u0439 \u0442\u0440\u0430\u043A\u0442" }, dol: { z: "arkanum", at: [146, -211], lv: 17, c: 25, n: "\u0422\u0438\u0445\u0438\u0439 \u0414\u043E\u043B" } };
for (const k in LANDS) {
  const T = LANDS[k].tele;
  TELE[k] = { z: k, at: T.at, lv: T.lv, c: T.c, n: T.n };
}
var ROAD = {};
for (const k in ROADS) {
  const r = ROADS[k];
  ROAD[k] = { z: r.z, at: r.at, lv: r.lv, from: "arkanum", p: r.from };
  ROAD[k + "B"] = { z: "arkanum", at: r.back, lv: 1, from: r.z, p: LANDS[r.z].gates[0] };
}
var CLIM = {
  n_frost: { k: "cold", n: "\u0421\u0442\u0443\u0436\u0430", c: "#8fdcff", gain: 0.62, item: "c_tea", wear: "c_fur", d: "\u0412\u044B \u0437\u0430\u043C\u0435\u0440\u0437\u0430\u0435\u0442\u0435. \u0413\u0440\u0435\u044E\u0442 \u043A\u043E\u0441\u0442\u0440\u044B, \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u0447\u0430\u0439 \u0438 \u043C\u0435\u0445\u043E\u0432\u043E\u0439 \u043F\u043B\u0430\u0449", spots: [[0, 98, 22], [24, 46, 6], [62, 34, 6], [-28, -2, 6], [-66, -28, 6], [10, -34, 6], [50, -50, 6], [2, -74, 6]] },
  n_sand: { k: "heat", n: "\u0417\u043D\u043E\u0439", c: "#ffae5a", gain: 0.62, item: "c_flask", wear: "c_veil", d: "\u0421\u043E\u043B\u043D\u0446\u0435 \u0441\u0443\u0448\u0438\u0442. \u041F\u043E\u043C\u043E\u0433\u0430\u044E\u0442 \u0442\u0435\u043D\u044C \u043D\u0430\u0432\u0435\u0441\u043E\u0432, \u043E\u0430\u0437\u0438\u0441, \u0444\u043B\u044F\u0433\u0430 \u0432\u043E\u0434\u044B \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043B\u0430\u0442\u043E\u043A", spots: [[0, 100, 22], [-58, 32, 19], [4, 62, 5.5], [6, 20, 5.5], [-72, -10, 5.5], [-4, -38, 5.5], [-84, -48, 5.5], [-34, -90, 5.5]] }
};
var climSafe = (w, x, z) => {
  const C2 = CLIM[w];
  return !C2 || C2.spots.some((s2) => Math.hypot(x - s2[0], z - s2[1]) < s2[2]);
};

// server/dung.js
var TWO = Math.PI * 2;
var SHARDS = 7;
var TACT = { mirror: "\u0426\u0430\u0440\u044C \u043F\u0440\u044F\u0447\u0435\u0442\u0441\u044F \u0441\u0440\u0435\u0434\u0438 \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0439", plague: "\u0426\u0430\u0440\u044C \u043E\u0442\u0440\u0430\u0432\u0438\u043B \u0441\u0430\u043C\u0443 \u0437\u0435\u043C\u043B\u044E", blood: "\u0426\u0430\u0440\u044C \u043F\u044C\u0451\u0442 \u0447\u0443\u0436\u0443\u044E \u043A\u0440\u043E\u0432\u044C", sand: "\u0426\u0430\u0440\u044C \u043F\u043E\u0434\u043D\u044F\u043B \u043F\u0435\u0441\u0447\u0430\u043D\u0443\u044E \u0431\u0443\u0440\u044E" };
var zoneDung = {
  // враги этапа расходятся по нескольким залам
  spread(s2, L2) {
    if (!s2.pts) return;
    let i = 0;
    for (const m of L2) {
      const p = s2.pts[i++ % s2.pts.length], a2 = rnd(TWO), r = rnd(s2.r || 5);
      let x = p[0] + Math.sin(a2) * r, z = p[1] + Math.cos(a2) * r;
      if (!freeAt(this.world, x, z)) {
        x = p[0];
        z = p[1];
      }
      m.x = m.hx = x;
      m.z = m.hz = z;
    }
  },
  // этап с ключом: по стражнику в каждом зале, ключ у одного
  hunt(s2) {
    if (!s2.hunt) return;
    const Q2 = this.dif, n = this.partyN(), H = s2.pts.map((p) => this.instMob(s2.hunt, { at: p, r: 1.5 }, Q2, 1 + (n - 1) * 0.34, n, this.lv, 0.8));
    this.keyId = pick(H).id;
    for (const m of H) m.keyer = 1;
  },
  // кислота жжёт и до начала этапа
  acidTick(dt) {
    const C2 = CAVES[this.world];
    if (!C2 || !(C2.acid || this.pools)) return;
    this.acT = (this.acT || 0) - dt;
    if (this.acT <= 0) {
      this.acT = 0.6;
      for (const p of this.players) if (!p.dead && this.inAcid(p.x, p.z)) {
        this.envHit(p, 0.055, "acid");
      }
    }
  },
  dungTick(dt) {
    const I = this.I, C2 = CAVES[this.world], now = this.S.now;
    if (!C2) return;
    if (this.keyId && this.go) {
      const m = this.mobs.get(this.keyId);
      if (!m || m.hp <= 0) {
        this.keyId = 0;
        this.cast({ t: "key" });
        for (const q of this.mobs.values()) if (q.inst) {
          q.inst = 0;
          q.noLoot = 1;
        }
        this.res = [];
      }
    }
    for (const m of this.mobs.values()) if (m.hp > 0 && m.K.boss) {
      const f = SCRIPT[m.kind];
      if (f && (m.thr.size || m.seen)) f(this, m, dt, m.sc_ || (m.sc_ = {}));
    }
    void I;
    void now;
  },
  inAcid(x, z) {
    const C2 = CAVES[this.world];
    for (const a2 of [...C2 && C2.acid || [], ...this.pools || []]) if (Math.hypot(x - a2[0], z - a2[1]) < a2[2] - 0.2) return true;
    return false;
  },
  // урон от места: щит и блок не помогают, зато перекат да
  envHit(p, k, why) {
    if (p.dead || p.inv > this.S.now || p.f & F.dodge && why !== "acid") return;
    const v = Math.max(1, Math.round(p.cs.hp * k));
    p.hp -= v;
    p.dirtyV = 1;
    p.combat = this.S.now;
    this.S.send(p, { t: "env", v, k: why });
    if (p.hp <= 0 && !(this.S.cheat && this.S.cheat(p))) this.S.die ? this.S.die(p, null) : 0;
  },
  pool(x, z, r, T) {
    const a2 = [+x.toFixed(1), +z.toFixed(1), r];
    (this.pools = this.pools || []).push(a2);
    this.cast({ t: "pool", x: a2[0], z: a2[1], r, d: T });
    this.fx.push({ t: 0, fn: (f) => {
      if (f.t < T) return false;
      this.pools.splice(this.pools.indexOf(a2), 1);
      return true;
    } });
  },
  // после матки: у кого семь осколков, тот может разбудить того, кто под ней
  shards() {
    for (const p of this.players) {
      const c = p.c;
      c.cnt.shard = Math.min(SHARDS, (c.cnt.shard || 0) + 1);
      this.S.send(p, { t: "shard", n: c.cnt.shard, m: SHARDS });
      this.S.self(p, "cnt");
    }
    if (this.mawed || ![...this.players].some((p) => (p.c.cnt.shard || 0) >= SHARDS)) return false;
    this.mawed = 1;
    for (const p of this.players) if ((p.c.cnt.shard || 0) >= SHARDS) {
      p.c.cnt.shard = 0;
      this.S.self(p, "cnt");
    }
    this.I = Object.assign({}, this.I, { st: [...this.I.st, { t: "\u0421\u0435\u043C\u044C \u043F\u0435\u0447\u0430\u0442\u0435\u0439 \u0441\u043E\u0448\u043B\u0438\u0441\u044C. \u041F\u043E\u0436\u0438\u0440\u0430\u0442\u0435\u043B\u044C \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F", at: [6, -88], boss: "b_maw", m: [["ant", 1]] }] });
    return true;
  }
};
var every = (S3, k, dt, T, first = T) => {
  S3[k] = (S3[k] ?? first) - dt;
  if (S3[k] > 0) return false;
  S3[k] = T;
  return true;
};
var live = (Z2, m, r = 40) => [...Z2.players].filter((p) => !p.dead && d2(p, m) < r);
var SCRIPT = {
  // паутина стягивается к ткачихе; в кольце есть разрыв
  b_web(Z2, m, dt, S3) {
    if (!every(S3, "web", dt, Z2.hard ? 17 : 21, 8)) return;
    const L2 = live(Z2, m, 30);
    if (!L2.length) return;
    const T = Z2.hard ? 6.5 : 8, x = m.x, z = m.z, R0 = 13, R1 = 3, gap = rnd(TWO), w = Z2.hard ? 0.42 : 0.6, hit = /* @__PURE__ */ new Set();
    Z2.cast({ t: "webr", x: +x.toFixed(1), z: +z.toFixed(1), r0: R0, r1: R1, d: T, g: +gap.toFixed(2), w });
    Z2.fx.push({ t: 0, fn: (f) => {
      if (m.hp <= 0) return true;
      const k = f.t / T;
      if (k >= 1) return true;
      const R = R0 + (R1 - R0) * k;
      for (const p of Z2.players) if (!p.dead && !hit.has(p) && Math.abs(Math.hypot(p.x - x, p.z - z) - R) < 0.55) {
        const a2 = Math.atan2(p.x - x, p.z - z), da = Math.abs(Math.atan2(Math.sin(a2 - gap), Math.cos(a2 - gap)));
        if (da < w || p.f & F.dodge || p.inv > Z2.S.now) continue;
        hit.add(p);
        Z2.envHit(p, Z2.hard ? 0.3 : 0.2, "web");
        p.ef.slow = { end: Z2.S.now + 2 };
        p.dirtyE = 1;
      }
      return false;
    } });
  },
  // голова втягивается — страж лечится, пока ему не собьют стойку
  b_ant(Z2, m, dt, S3) {
    if (S3.in) {
      S3.in -= dt;
      if (m.brk > Z2.S.now || S3.in <= 0) {
        const ok = m.brk > Z2.S.now;
        S3.in = 0;
        delete m.ef.armor;
        Z2.cast({ t: "bx", m: m.id, k: "head", on: 0, ok: ok ? 1 : 0 });
      } else {
        if (every(S3, "hs", dt, 1)) {
          const g = Math.round(m.hpMax * (Z2.hard ? 0.016 : 0.011));
          m.hp = Math.min(m.hpMax, m.hp + g);
          Z2.cast({ t: "mheal", m: m.id, v: g });
        }
      }
    } else if (m.hp < m.hpMax * 0.85 && every(S3, "hd", dt, Z2.hard ? 15 : 19, 6)) {
      S3.in = 7;
      m.ef.armor = { t: 7.2, x: 0.5 };
      S3.h = S3.h === 1 ? 2 : 1;
      Z2.cast({ t: "bx", m: m.id, k: "head", on: S3.h, d: 7 });
    }
    if (every(S3, "ac", dt, Z2.hard ? 7 : 9.5, 6)) for (const p of live(Z2, m, 26).slice(0, 3)) {
      const x = p.x + rnd(-1, 1), z = p.z + rnd(-1, 1);
      Z2.danger(m, x, z, 2.2, 1.2, 0.5);
      Z2.fx.push({ t: 0, fn: (f) => {
        if (f.t < 1.2) return false;
        if (freeAt(Z2.world, x, z)) Z2.pool(x, z, 2.1, 11);
        return true;
      } });
    }
  },
  // матка откладывает яйца: не разбил за восемь секунд — вылупится солдат
  b_hive(Z2, m, dt, S3) {
    if (every(S3, "eg", dt, Z2.hard ? 13 : 17, 7)) for (let i = 0, n = Math.min(6, 2 + Z2.partyN()); i < n; i++) {
      const a2 = rnd(TWO), r = rnd(5, 11), x = m.x + Math.sin(a2) * r, z = m.z + Math.cos(a2) * r;
      if (!freeAt(Z2.world, x, z)) continue;
      const q = Z2.spawn("egg", Z2.lv, x, z, { r: 0.1, scale: 1 + (Z2.partyN() - 1) * 0.3, dk: 1, inst: 1, noscale: 1 });
      q.owner = m.id;
      q.noLoot = 1;
      q.hatch = Z2.S.now + 8;
    }
    for (const q of [...Z2.mobs.values()]) if (q.hatch && q.hp > 0 && q.hatch < Z2.S.now) {
      const { x, z } = q;
      Z2.mobs.delete(q.id);
      Z2.cast({ t: "hatch", x: +x.toFixed(1), z: +z.toFixed(1), m: q.id });
      const a2 = Z2.instMob(Z2.hard ? pick(["antS", "ant", "antA"]) : pick(["ant", "antA"]), { at: [x, z], r: 0.2 }, Z2.dif, 1 + (Z2.partyN() - 1) * 0.3, Z2.partyN(), Z2.lv, 0.7), T = Z2.target(m);
      a2.owner = m.id;
      a2.noLoot = 1;
      if (T) {
        a2.thr.set(T, 3);
        a2.st = "chase";
      }
    }
  },
  b_maw(Z2, m, dt, S3) {
    SCRIPT.b_hive(Z2, m, dt, S3);
    if (every(S3, "dv", dt, 16, 10)) {
      const T = pick(live(Z2, m, 40));
      if (T) {
        m.x = m.hx = clamp(T.x, m.x - 12, m.x + 12);
        m.z = m.hz = clamp(T.z, m.z - 12, m.z + 12);
        if (!freeAt(Z2.world, m.x, m.z)) {
          m.x = m.hx = 6;
          m.z = m.hz = -88;
        }
        Z2.danger(m, m.x, m.z, 5, 1.1, 1.6);
        Z2.cast({ t: "bx", m: m.id, k: "dive" });
      }
    }
  },
  // царь каждый раз сражается иначе
  b_phar(Z2, m, dt, S3) {
    if (!S3.t) {
      S3.t = pick(Object.keys(TACT));
      Z2.cast({ t: "bx", m: m.id, k: "tact", s: TACT[S3.t], i: S3.t });
    }
    if (S3.t === "mirror") {
      if (S3.n > 0) {
        S3.n = [...Z2.mobs.values()].filter((q) => q.fake && q.hp > 0).length;
        if (!S3.n) {
          delete m.ef.armor;
          Z2.cast({ t: "bx", m: m.id, k: "mirror", on: 0 });
        }
      } else if (every(S3, "mi", dt, 24, 7)) {
        const n = Z2.hard ? 4 : 3;
        for (let i = 0; i < n; i++) {
          const a2 = i / n * TWO + rnd(0.5), q = Z2.instMob("mummy", { at: [m.x + Math.sin(a2) * 5, m.z + Math.cos(a2) * 5], r: 0.3 }, Z2.dif, 1, 1, Z2.lv, 0.5);
          q.fake = 1;
          q.noLoot = 1;
          q.owner = m.id;
          q.name = MOBS.b_phar.n;
          const T = Z2.target(m);
          if (T) {
            q.thr.set(T, 3);
            q.st = "chase";
          }
        }
        S3.n = n;
        m.ef.armor = { t: 14, x: 0.12 };
        Z2.cast({ t: "bx", m: m.id, k: "mirror", on: 1 });
      }
    } else if (S3.t === "plague") {
      if (every(S3, "pl", dt, Z2.hard ? 4.5 : 6, 4)) for (const p of live(Z2, m, 34)) {
        const x = p.x, z = p.z;
        Z2.danger(m, x, z, 2, 1.1, 0.35);
        Z2.fx.push({ t: 0, fn: (f) => {
          if (f.t < 1.1) return false;
          if (freeAt(Z2.world, x, z)) Z2.pool(x, z, 1.9, 14);
          return true;
        } });
      }
      if (every(S3, "pt", dt, 0.6)) {
        for (const p of Z2.players) if (!p.dead && Z2.inAcid(p.x, p.z)) Z2.envHit(p, 0.06, "acid");
      }
    } else if (S3.t === "blood") {
      const h = m.dmgOut || 0;
      if (h > (S3.bl || 0)) {
        const g = Math.round(Math.min(m.hpMax * 0.03, (h - (S3.bl || 0)) * 5));
        m.hp = Math.min(m.hpMax, m.hp + g);
        S3.bl = h;
        Z2.cast({ t: "mheal", m: m.id, v: g });
      }
      if (every(S3, "bs", dt, 12, 6)) for (const p of live(Z2, m, 34).slice(0, 4)) for (let i = 0; i < 5; i++) Z2.danger(m, m.x + (p.x - m.x) * (i + 1) / 5, m.z + (p.z - m.z) * (i + 1) / 5, 1.5, 0.8 + i * 0.14, 0.7);
    } else {
      S3.a = (S3.a || 0) + dt * 0.5;
      if (every(S3, "sn", dt, 0.9, 4)) for (let i = 0; i < 3; i++) for (const r of [4.5, 9]) {
        const a2 = S3.a + i / 3 * TWO + r * 0.1;
        Z2.danger(m, m.x + Math.sin(a2) * r, m.z + Math.cos(a2) * r, 1.9, 1, 0.6);
      }
    }
  }
};
var serverDung = {
  // зной и стужа: копятся в открытом мире, на пределе отнимают здоровье
  climate(p, dt) {
    const Z2 = p.zone, C2 = Z2.type === "wild" && CLIM[Z2.world];
    if (!C2) {
      if (p.cl) {
        p.cl = 0;
        this.send(p, { t: "cl", v: 0 });
      }
      return;
    }
    const now = this.now, ok = climSafe(Z2.world, p.x, p.z) || p.ef.clim, wear = this.cnt(p, C2.wear) > 0 ? 0.5 : 1, v0 = p.cl || 0;
    p.cl = clamp(v0 + (ok ? -16 : C2.gain * wear) * dt, 0, 100);
    if ((p.clT = (p.clT || 0) - dt) <= 0) {
      p.clT = 1;
      const v = Math.round(p.cl);
      if (v !== p.clS) {
        p.clS = v;
        this.send(p, { t: "cl", v, k: C2.k, s: ok ? 1 : 0 });
      }
      if (p.cl >= 100 && !p.dead) {
        Z2.envHit(p, 0.03, C2.k);
        if (now - (p.clM || -99) > 30) {
          p.clM = now;
          this.send(p, { t: "sys", s: C2.d });
        }
      }
    }
  }
};

// server/world.js
var { MOBS: MOBS3, ITEMS: ITEMS3, WT: WT3 } = data_exports;
var { SKILLS: SKILLS3, INST: INST2 } = data2_exports;
var TWO2 = Math.PI * 2;
var rnd = (a2 = 1, b) => b === void 0 ? Math.random() * a2 : a2 + Math.random() * (b - a2);
var ri = (a2, b) => Math.floor(rnd(a2, b + 1));
var pick = (L2) => L2[Math.floor(Math.random() * L2.length)];
var clamp = (v, a2, b) => v < a2 ? a2 : v > b ? b : v;
var d2 = (a2, b) => Math.hypot(a2.x - b.x, a2.z - b.z);
var adiff2 = (a2, b) => {
  let d = (b - a2) % TWO2;
  if (d > Math.PI) d -= TWO2;
  if (d < -Math.PI) d += TWO2;
  return d;
};
var bits = {};
var gridOf = (w) => {
  const g = grids_default[w];
  if (!g) return null;
  return bits[w] || (bits[w] = Object.assign({}, g, { B: Buffer.from(g.b, "base64") }));
};
var freeAt = (w, x, z) => {
  if (CAVES[w]) return caveD(CAVES[w], x, z) > 0.7;
  const g = gridOf(w);
  if (!g) return true;
  const i = Math.round(x / g.st) - g.x0, j = Math.round(z / g.st) - g.z0;
  if (i < 0 || j < 0 || i >= g.w || j >= g.h) return false;
  const q = j * g.w + i;
  return !!(g.B[q >> 3] >> (q & 7) & 1);
};
var nearFree = (w, x, z, r) => {
  for (let i = 0; i < 24; i++) {
    const a2 = rnd(TWO2), q = Math.sqrt(Math.random()) * r, X = x + Math.cos(a2) * q, Z2 = z + Math.sin(a2) * q;
    if (freeAt(w, X, Z2)) return [X, Z2];
  }
  for (let q = 0; q < 14; q += 1) for (let a2 = 0; a2 < 6.28; a2 += 0.5) if (freeAt(w, x + Math.cos(a2) * q, z + Math.sin(a2) * q)) return [x + Math.cos(a2) * q, z + Math.sin(a2) * q];
  return [x, z];
};
var BAL = { bossHp: 0.8, bossDmg: 0.48, mobDmg: 0.76, bossWind: 0.6, mobWind: 0.5, crowd: 0.13, crowdMin: 0.5, capMob: 0.1, capElite: 0.13, capBoss: 0.14 };
var Zone = class {
  constructor(S3, id, world, o = {}) {
    this.S = S3;
    this.id = id;
    this.world = world;
    Object.assign(this, o);
    this.players = /* @__PURE__ */ new Set();
    this.mobs = /* @__PURE__ */ new Map();
    this.nodes = /* @__PURE__ */ new Map();
    this.fx = [];
    this.acc = 0;
    this.born = S3.now;
    this.tok = 0;
  }
  // ---------- враги ----------
  spawn(kind, lv, x, z, o = {}) {
    const k = MOBS3[kind], id = this.S.nid();
    const [X, Z2] = o.exact ? [x, z] : nearFree(this.world, x, z, o.r || 1);
    const m = Object.assign({ id, kind, K: k, lv, x: X, z: Z2, hx: X, hz: Z2, yaw: rnd(TWO2), stt: 0, spd: 0, st: "idle", t: rnd(3), cd: rnd(0.4, 1.4), cds: k.atk.map(() => rnd(0, 2)), thr: /* @__PURE__ */ new Map(), ef: {}, dmgBy: /* @__PURE__ */ new Map(), wr: 7 }, o);
    const sc = o.scale || 1;
    m.hpMax = Math.round(mobHP(lv) * 1.35 * k.hp * sc * (k.boss ? BAL.bossHp : 1));
    m.hp = m.hpMax;
    m.dmg = mobDMG(lv) * 1.5 * k.dmg * (o.dk || 1) * (k.boss ? BAL.bossDmg : BAL.mobDmg);
    this.mobs.set(id, m);
    return m;
  }
  mobInfo(m) {
    return { id: m.id, k: m.kind, lv: m.lv, hp: m.hpMax, c: m.hp, x: +m.x.toFixed(1), z: +m.z.toFixed(1), el: m.elite ? 1 : void 0, nm: m.name, af: m.af ? Object.keys(m.af) : void 0, sd: m.shade ? 1 : void 0, ch: m.champ ? 1 : void 0 };
  }
  near(x, z, r) {
    const L2 = [];
    for (const p of this.players) if (!p.dead && Math.hypot(p.x - x, p.z - z) < r) L2.push(p);
    return L2;
  }
  // ---------- такт ----------
  tick(dt) {
    const S3 = this.S;
    this.acc += dt;
    if (!this.players.size) {
      this.empty = (this.empty || 0) + dt;
      if (this.type === "inst" && this.empty > 90) S3.closeZone(this);
      if (this.type === "inst") return;
    } else this.empty = 0;
    if (this.type === "inst") this.instTick(dt);
    if (this.spawns) this.spawnTick(dt);
    for (const m of this.mobs.values()) this.mobTick(m, dt);
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const f = this.fx[i];
      f.t += dt;
      if (f.fn(f, dt)) this.fx.splice(i, 1);
    }
  }
  spawnTick(dt) {
    this.spT = (this.spT || 0) - dt;
    if (this.spT > 0) return;
    this.spT = 1;
    const now = this.S.now;
    for (const s2 of this.spawns) {
      const act = this.players.size && this.near(s2.x, s2.z, 95).length;
      if (!act) {
        if (s2.L.length && now - (s2.last || 0) > 40) {
          for (const m of s2.L) this.mobs.delete(m.id);
          s2.L = [];
          s2.q = [];
        }
        continue;
      }
      s2.last = now;
      if (!s2.q) s2.q = [];
      s2.L = s2.L.filter((m) => this.mobs.has(m.id));
      while (s2.L.length + s2.q.length < s2.n) s2.q.push(s2.boot ? now + (s2.slow ? 240 : rnd(14, 26)) : 0);
      s2.boot = 1;
      s2.q = s2.q.filter((t) => {
        if (t > now) return true;
        const el = !s2.k.elite && Math.random() < 0.035;
        const tn = this.id === "arkanum" && this.S.tainted(s2.x, s2.z), m = this.spawn(s2.kind, ri(s2.a, s2.b) + (el ? 2 : 0) + (tn ? 2 : 0), s2.x, s2.z, { r: s2.r, sp: s2, elite: el, shade: tn ? 1 : 0, scale: (el ? 2.6 : 1) * (tn ? 1.35 : 1), dk: (el ? 1.25 : 1) * (tn ? 1.25 : 1) });
        s2.L.push(m);
        return false;
      });
    }
  }
  target(m) {
    let b = null, bs = 0;
    for (const [p, v] of m.thr) {
      if (p.zone !== this || p.dead || p.off) {
        m.thr.delete(p);
        continue;
      }
      const s2 = v / (4 + d2(p, m));
      if (s2 > bs) {
        bs = s2;
        b = p;
      }
    }
    return b;
  }
  mobTick(m, dt) {
    const k = m.K;
    if (m.hp <= 0) return;
    m.t += dt;
    for (let i = 0; i < m.cds.length; i++) m.cds[i] = Math.max(0, m.cds[i] - dt);
    m.cd -= dt;
    const e = m.ef;
    let slow = 1;
    for (const q in e) {
      const f = e[q];
      f.t -= dt;
      if (f.k) {
        f.a = (f.a || 0) + dt;
        if (f.a >= 1) {
          f.a -= 1;
          this.hurt(m, f.by, Math.max(1, Math.round(f.k)), { dot: q });
          if (m.hp <= 0) return;
        }
      }
      if (f.t <= 0) delete e[q];
    }
    if (e.slow) slow *= 0.5;
    if (m.kv) {
      const X = m.x + m.kv[0] * dt, Z2 = m.z + m.kv[1] * dt;
      if (freeAt(this.world, X, Z2)) {
        m.x = X;
        m.z = Z2;
      }
      m.kv[0] *= Math.exp(-dt * 7);
      m.kv[1] *= Math.exp(-dt * 7);
      if (Math.hypot(...m.kv) < 0.2) m.kv = null;
    }
    if (m.held) return this.heldTick(m, dt);
    if (e.halt) {
      m.stt = 6;
      m.spd = 0;
      if (m.wind) m.wind.t += dt;
      return;
    }
    if (e.stun) {
      m.stt = 3;
      m.spd = 0;
      if (m.wind) {
        m.wind = null;
      }
      return;
    }
    if (k.still) {
      m.spd = 0;
      m.stt = 0;
      return;
    }
    if (m.wind) {
      const w = m.wind;
      w.t -= dt;
      m.stt = 2;
      m.spd = 0;
      if (w.dash && w.t < 0.06 && !w.mv) {
        w.mv = 1;
      }
      if (w.t <= 0) {
        m.wind = null;
        this.resolve(m, w);
      }
      return;
    }
    let T = this.target(m);
    if (!T && k.agg && !e.blind && !this.peace) {
      let bd = k.agg * (m.boss ? 1.4 : 1);
      for (const p of this.players) {
        if (p.dead || p.ef.stealth || p.safe || p.noagg > this.S.now) continue;
        const d = d2(p, m), r = m.K.boss ? k.agg : bd * clamp(1 - (p.c.lvl - m.lv) * 0.07, 0.35, 1.15);
        if (d < r) {
          T = p;
          m.thr.set(p, 1);
          break;
        }
      }
    }
    if (T && m.st !== "ret") {
      const home = Math.hypot(m.x - m.hx, m.z - m.hz), lim = m.K.boss ? 60 : 34;
      if (home > lim && !m.rf || T.safe && this.type === "wild" || T.ef.stealth && !m.K.boss) {
        m.st = "ret";
        m.thr.clear();
        m.dmgBy.clear();
        return;
      }
      m.st = "chase";
      if (m.K.boss && !m.seen) {
        m.seen = 1;
        this.cast({ t: "boss", m: m.id });
      }
      const dx = T.x - m.x, dz = T.z - m.z, d = Math.hypot(dx, dz) || 0.01;
      if (e.peace) {
        m.spd = 0;
        m.stt = 0;
        return;
      }
      if (m.cd <= 0 && !e.mute) {
        const A3 = [];
        k.atk.forEach((a2, i) => {
          if (m.cds[i] > 0) return;
          const r = a2[0] === "arc" ? a2[1] + k.rad * 0.3 : a2[0] === "circle" ? a2[1] * 0.85 : a2[0] === "ring" ? a2[1] * 1.3 : a2[0] === "summon" || a2[0] === "heal" ? 99 : a2[0] === "spot" ? 18 : a2[1] * 0.9;
          if (d < r + 0.4 && (a2[0] !== "heal" || m.hp < m.hpMax * 0.75) && !(a2[7] && a2[7].dash && d < 2.6)) A3.push(i);
        });
        if (A3.length) {
          const i = A3.length > 1 ? A3.reduce((x, y) => k.atk[y][6] * Math.random() > k.atk[x][6] * Math.random() ? y : x) : A3[0];
          if (this.mayHit(m, T, k.atk[i])) {
            this.windup(m, i, T);
            return;
          }
          m.cd = 0.18;
          m.que = 1.2;
        }
      }
      if (m.que > 0 && !k.boss && !e.root) {
        m.que -= dt;
        return this.circle(m, T, dx, dz, d, k.sp * slow, dt);
      }
      const far = k.far || 0, stop = far ? far : Math.max(0.9, k.atk[0][1] * 0.8);
      let ma = Math.atan2(dx, dz), go = d > stop;
      if (far && d < far * 0.55) {
        ma += Math.PI;
        go = true;
      }
      if (e.root) go = false;
      if (m.af && m.af.haunt && d > 6.5 && !e.root && this.S.now > (m.hnT || 0)) {
        m.hnT = this.S.now + 4.5;
        const T1 = this.target(m);
        if (T1) {
          const a2 = Math.atan2(m.x - T1.x, m.z - T1.z), X = T1.x + Math.sin(a2) * 1.8, Z2 = T1.z + Math.cos(a2) * 1.8;
          if (freeAt(this.world, X, Z2)) {
            this.castNear(m, 60, { t: "mjump", m: m.id, x: +X.toFixed(1), z: +Z2.toFixed(1) });
            m.x = X;
            m.z = Z2;
            m.cd = Math.max(m.cd, 0.5);
          }
        }
      }
      const v = k.sp * slow * (m.rage ? 1.2 : 1) * (m.af && m.af.fury ? 1.2 : 1);
      if (go) this.move(m, ma, Math.min(v * dt, Math.abs(d - stop) + 0.05), dt);
      else {
        m.spd = 0;
      }
      m.yaw += adiff2(m.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 9);
      m.stt = m.spd > 0.3 ? 1 : 0;
      if (k.boss && !m.rage && m.hp < m.hpMax * 0.3) {
        m.rage = 1;
        this.cast({ t: "rage", m: m.id });
      }
      return;
    }
    if (m.st === "ret" || m.st === "chase") {
      const dx = m.hx - m.x, dz = m.hz - m.z, d = Math.hypot(dx, dz);
      m.st = "ret";
      m.hp = Math.min(m.hpMax, m.hp + m.hpMax * dt * 0.25);
      if (d < 1.5) {
        m.st = "idle";
        m.stt = 0;
        m.spd = 0;
        m.hp = m.hpMax;
        m.rage = 0;
        m.seen = 0;
        m.dmgBy.clear();
      } else {
        this.move(m, Math.atan2(dx, dz), Math.min(d, k.sp * 1.5 * dt), dt);
        m.yaw = Math.atan2(dx, dz);
        m.stt = 1;
      }
      return;
    }
    if (m.wt === void 0 || m.wt <= 0) {
      m.wt = rnd(2.5, 8);
      if (Math.random() < 0.6 && !k.boss) {
        const a2 = rnd(TWO2), r = rnd(m.wr);
        m.go = [m.hx + Math.cos(a2) * r, m.hz + Math.sin(a2) * r];
      } else m.go = null;
    }
    m.wt -= dt;
    if (m.go) {
      const dx = m.go[0] - m.x, dz = m.go[1] - m.z, d = Math.hypot(dx, dz);
      if (d < 0.4) m.go = null;
      else {
        const a2 = Math.atan2(dx, dz);
        if (!this.move(m, a2, Math.min(d, k.sp * 0.32 * dt), dt)) m.go = null;
        m.yaw += adiff2(m.yaw, a2) * Math.min(1, dt * 5);
        m.stt = 1;
        return;
      }
    }
    m.stt = 0;
    m.spd = 0;
  }
  move(m, a2, st, dt) {
    const w = this.world;
    for (const o of [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9]) {
      let X = m.x + Math.sin(a2 + o) * st, Z2 = m.z + Math.cos(a2 + o) * st;
      if (!freeAt(w, X, Z2) && freeAt(w, m.x, m.z)) continue;
      let px = 0, pz = 0;
      for (const q of this.mobs.values()) if (q !== m && Math.abs(q.x - X) < 2 && Math.abs(q.z - Z2) < 2) {
        const dx = X - q.x, dz = Z2 - q.z, d = Math.hypot(dx, dz), r = (q.K.rad + m.K.rad) * 0.95;
        if (d < r && d > 1e-3) {
          px += dx / d * (r - d) * 0.5;
          pz += dz / d * (r - d) * 0.5;
        }
      }
      if (freeAt(w, X + px, Z2 + pz)) {
        X += px;
        Z2 += pz;
      }
      m.spd = Math.hypot(X - m.x, Z2 - m.z) / dt;
      m.x = X;
      m.z = Z2;
      return true;
    }
    m.spd = 0;
    return false;
  }
  // ---------- приём врага: сначала замах с показом области, потом урон ----------
  windup(m, i, T) {
    const a2 = m.K.atk[i], [sh, r, w, wd0, k, an, cd] = a2, o = a2[7], DQ = this.dif || EASY, fu = m.af && m.af.fury ? 0.72 : 1, cb = m.K.boss && DQ.combo && (m.ph || 0) >= DQ.ph.length - 1 && !m.cmb && Math.random() < DQ.combo ? 1 : 0, wind = Math.max(wd0, m.K.boss ? BAL.bossWind : BAL.mobWind) * DQ.wind;
    m.cds[i] = cd * rnd(0.9, 1.2);
    m.cmb = cb;
    if (cb) m.cds = m.cds.map((c, j) => j === i ? c : Math.min(c, 0.2));
    m.cd = wind + (cb ? 0.12 : (m.K.boss ? rnd(0.75, 1.4) : rnd(0.7, 1.5)) * (m.rage ? 0.7 : 1) * DQ.rest * fu);
    m.yaw = Math.atan2(T.x - m.x, T.z - m.z);
    const W2 = { i, sh, r, w, k, t: wind * (m.rage ? 0.9 : 1), x: m.x, z: m.z, yaw: m.yaw, dash: o && o.dash };
    const msg = { t: "ma", m: m.id, i, y: +m.yaw.toFixed(2), w: +W2.t.toFixed(2), x: +m.x.toFixed(2), z: +m.z.toFixed(2) };
    if (sh === "spot") {
      W2.sp = [];
      const L2 = this.near(m.x, m.z, 24);
      for (let q = 0; q < w; q++) {
        const p = q < L2.length ? L2[q] : pick(L2) || T, j = q < L2.length ? 0 : 5;
        W2.sp.push([+(p.x + rnd(-j, j)).toFixed(1), +(p.z + rnd(-j, j)).toFixed(1)]);
      }
      msg.sp = W2.sp;
    }
    if (sh === "summon") {
      W2.id = o;
    }
    if (sh === "shot") {
      W2.tg = T;
      W2.p = o;
      W2.yaw = m.yaw;
      const d = Math.min(r, d2(T, m));
      W2.tx = T.x;
      W2.tz = T.z;
      msg.tx = +T.x.toFixed(1);
      msg.tz = +T.z.toFixed(1);
      W2.fl = d / 16;
    }
    m.wind = W2;
    (this.shown = this.shown || {})[m.kind + "." + i] = [this.S.now, m.x, m.z];
    this.castNear(m, 70, msg);
  }
  resolve(m, w) {
    const { x, z } = m, hit = (p, k2 = w.k) => this.hitPlayer(p, m, m.dmg * k2 * (m.ef.weak ? 0.75 : 1) * (this.S.ev && this.S.ev.hard && this.type !== "inst" ? 1 + this.S.ev.hard : 1), w.sh, w.i), L2 = this.near(x, z, 40), k = m.K, inDash = !!w.dash;
    if (w.sh === "arc") {
      for (const p of L2) if (d2(p, m) < w.r + k.rad * 0.4 + 0.35 && Math.abs(adiff2(w.yaw, Math.atan2(p.x - x, p.z - z))) < w.w / 2 + 0.25) hit(p);
    } else if (w.sh === "circle") {
      for (const p of L2) if (d2(p, m) < w.r + 0.25) hit(p);
    } else if (w.sh === "ring") {
      for (const p of L2) {
        const d = d2(p, m);
        if (d < w.r + 0.2 && d > w.w) hit(p);
      }
    } else if (w.sh === "cone") {
      for (const p of L2) if (d2(p, m) < w.r + 0.3 && Math.abs(adiff2(w.yaw, Math.atan2(p.x - x, p.z - z))) < w.w / 2 + 0.1) hit(p);
    } else if (w.sh === "spot") {
      for (const [a2, b] of w.sp) for (const p of L2) if (Math.hypot(p.x - a2, p.z - b) < w.r + 0.2) hit(p);
    } else if (w.sh === "line") {
      const sx = Math.sin(w.yaw), cz = Math.cos(w.yaw);
      for (const p of L2) {
        const dx = p.x - x, dz = p.z - z, f = dx * sx + dz * cz, s2 = Math.abs(dx * cz - dz * sx);
        if (f > -0.6 && f < w.r + 0.4 && s2 < w.w / 2 + 0.35) hit(p);
      }
      if (inDash) {
        let q = 0;
        while (q < w.r - 1 && freeAt(this.world, x + sx * (q + 0.5), z + cz * (q + 0.5))) q += 0.5;
        m.x = x + sx * q;
        m.z = z + cz * q;
      }
    } else if (w.sh === "shot") {
      const T = w.tg, X = w.tx, Z2 = w.tz;
      this.fx.push({ t: 0, fn: (f) => {
        if (f.t < w.fl) return false;
        if (T.zone === this && !T.dead && Math.hypot(T.x - X, T.z - Z2) < 1.15) hit(T);
        return true;
      } });
    } else if (w.sh === "summon") {
      let n = 0;
      for (const q of this.mobs.values()) if (q.owner === m.id) n++;
      const c = Math.min(w.w, 6 - n);
      for (let i = 0; i < c; i++) {
        const q = this.spawn(w.id, Math.max(1, m.lv - 1), x, z, { r: 5, owner: m.id, noLoot: 1, dk: 0.6, scale: 0.45, inst: m.inst });
        for (const p of L2.slice(0, 1)) q.thr.set(p, 5);
      }
    } else if (w.sh === "heal") {
      const hv = m.hpMax * w.k / (m.K.boss && this.dif ? this.dif.bhp * 1.4 : 1);
      m.hp = Math.min(m.hpMax, m.hp + hv);
      this.castNear(m, 70, { t: "mheal", m: m.id, v: Math.round(hv) });
    }
  }
  hitPlayer(p, m, dmg, sh, wi) {
    if (p.c.lvl < 10) dmg *= 0.6 + p.c.lvl * 0.04;
    const S3 = this.S, DQ = this.dif || EASY;
    if (p.dead || p.zone !== this || p.safe) return;
    const now = S3.now;
    if (p.lastHit && p.lastHit[0] === m.id && now - p.lastHit[1] < 0.12) return;
    p.lastHit = [m.id, now];
    if (p.f & F.dodge || p.inv > now) {
      p.c.style.dodges++;
      if (now - (p.rollT || -9) > 0.4) S3.onDodge(p);
      S3.send(p, { t: "ev", k: "dodge", m: m.id });
      if (p.cs.b.counter || 1) p.perfect = now;
      return;
    }
    if (!m.K.boss) {
      let n = 0;
      for (const q of this.mobs.values()) if (q.hp > 0 && q.st === "chase" && q.thr.has(p) && d2(q, p) < 16) n++;
      dmg *= Math.max(DQ.cmin, 1 / (1 + DQ.crowd * Math.max(0, n - 1)));
    }
    if (now - (p.hurtT || -9) < 0.5 && p.hurtBy !== m.id) dmg *= DQ.graze;
    p.hurtT = now;
    p.hurtBy = m.id;
    if (p.mir && S3.mirrored(p, m, wi)) return;
    if (m.ef && m.ef.known && m.ef.known.by === p) dmg *= 1 - m.ef.known.k;
    const tk = S3.takeK(p, m, wi);
    if (!tk) return;
    {
      const q = this.block(p, m, dmg, sh);
      if (q === true) return;
      dmg = q;
    }
    let v = dmg * tk * p.cs.red * rnd(0.9, 1.1);
    const ef = p.ef;
    if (ef.def) v *= 1 - ef.def.v;
    if (ef.buff) {
      for (const b of ef.buff) if (b.def) v *= 1 - b.def;
    }
    if (m.ef && m.ef.weak) v *= 0.85;
    if (p.guard && p.guard.t > now) {
      const g = p.guard;
      const took = v * g.k;
      v -= took;
      if (g.ret && m.hp > 0) this.hurt(m, p, Math.round(Math.min(took * g.ret * 2, p.cs.pow * 3 * g.ret)), { skill: 1 });
      S3.send(p, { t: "ev", k: "block" });
      S3.onBlock(p);
    }
    if (p.sh > 0) {
      const s2 = Math.min(p.sh, v);
      p.sh -= s2;
      v -= s2;
    }
    {
      const a2 = m.K && m.K.atk[wi], k = a2 ? a2[4] : 1, up = 1 + 0.12 * Math.max(0, m.lv - p.c.lvl - 1);
      v = Math.min(v, p.cs.hp * (m.K.boss ? DQ.capB : m.elite || m.K.elite ? DQ.capE : DQ.capM) * Math.max(1, k) * up);
    }
    v = Math.max(1, Math.round(v));
    if (p.cs.b.thorn && m.hp > 0) this.hurt(m, p, Math.round(v * p.cs.b.thorn * 3), { dot: "thorn" });
    v = S3.onHurt(p, v, m);
    p.hp -= v;
    m.dmgOut = (m.dmgOut || 0) + v;
    p.combat = now;
    p.c.style.dmgIn += v;
    p.pain = Math.min(p.cs.hp * 1.5, (p.pain || 0) + v);
    if (ef.weakp) v *= 0.5;
    S3.castSeen(p, { t: "ph", p: p.id, v, m: m.id, hp: Math.max(0, Math.round(p.hp)) });
    if (m.af && m.af.vamp && m.hp > 0) {
      const g = Math.round(Math.max(0, Math.min(m.hpMax * (m.K.boss ? 0.012 : 0.07), v * 3, m.hpMax * (m.K.boss ? 0.15 : 0.6) - (m.vs || 0))));
      m.vs = (m.vs || 0) + g;
      m.hp = Math.min(m.hpMax, m.hp + g);
      this.castNear(m, 60, { t: "mheal", m: m.id, v: g });
    }
    if (p.hp <= 0) S3.die(p, m);
    else p.dirtyV = 1;
  }
  // ---------- урон по врагу ----------
  hurt(m, p, v, o = {}) {
    if (this.over && this.iid) return;
    if (m.hp <= 0) return 0;
    if (m.ef && m.ef.armor) v = Math.max(1, Math.round(v * m.ef.armor.x));
    const S3 = this.S;
    if (p) {
      if (m.st === "ret") return 0;
      const n = m.dmgBy.size;
      if (!m.dmgBy.has(p.c.id) && m.K.boss && !m.noscale) {
        if (n >= 1 && !o.dot) {
          const add2 = Math.round(m.hpMax0 * 0.62);
          m.hpMax += add2;
          m.hp += add2;
        } else if (!n) {
          m.hpMax0 = m.hpMax;
        }
      }
      if (m.ef.mark) v = Math.round(v * 1.15);
      m.dmgBy.set(p.c.id, (m.dmgBy.get(p.c.id) || 0) + v);
      m.thr.set(p, (m.thr.get(p) || 0) + v * (p.cls === "warden" || p.cs.W.block ? 2.2 : 1));
      p.combat = S3.now;
    }
    if (m.af && m.af.armor && !(m.brk > S3.now)) v = Math.max(1, Math.round(v * (m.K.boss ? 0.78 : 0.6)));
    m.hp -= v;
    if (m.st === "idle") m.st = "chase";
    if (p) {
      p.c.style.dmgOut += v;
      if (!o.dot) {
        p.c.style.w[p.cs.w] = (p.c.style.w[p.cs.w] || 0) + v;
        if (p.hp < p.cs.hp * 0.3) {
          p.c.style.low += v;
          S3.temper(p, "will", 0.25);
        }
      }
      const l = p.cs.b.leech + (o.leech || 0) + S3.buffOf(p, "leech");
      if (l) S3.heal(p, p, v * l, 1);
    }
    if (p && o.po) this.poise(m, p, o.po);
    if (p && !o.dot && !m.wind && !m.K.boss) m.cd = Math.max(m.cd, 0.22);
    this.castNear(m, 60, { t: "mh", m: m.id, v, by: p ? p.id : 0, c: o.crit ? 1 : void 0, d: o.dot, o: m.hp > 0 ? this.poisePct(m) : void 0, h: o.big ? 1 : void 0 });
    if (m.hp <= 0) this.kill(m, p);
    else if (m.K.boss) this.phase(m);
    return v;
  }
  effect(m, p, st, mul) {
    if (!st || m.hp <= 0) return;
    const boss = m.K.boss, E1 = m.ef, B2 = p.cs.b, ck = 1 + (B2.ctl || 0), dk = 1 + (B2.dotd || 0), base = (p.cs.W.mag ? p.cs.mpow : p.cs.pow) * dk;
    if (st.stun && (!boss || !E1.imm)) {
      E1.stun = { t: st.stun * ck * (boss ? 0.35 : 1) };
      if (boss) E1.imm = { t: 9 };
      m.wind = null;
    }
    if (st.root) E1.root = { t: st.root * ck * (boss ? 0.3 : 1) };
    for (const q of ["slow", "weak", "mark", "mute"]) if (st[q]) E1[q] = { t: st[q] * (q === "mark" ? 1 : ck) * (boss && q !== "mark" ? 0.5 : 1) };
    for (const [q, c] of [["bleed", 0.16], ["burn", 0.2], ["poison", 0.18]]) if (st[q]) {
      let n = 1;
      if (B2.dotstack) {
        const o = E1[q];
        n = o && o.by === p ? Math.min(3, (o.n || 1) + 1) : 1;
        if (q === "poison") E1.slow = { t: 2.5 };
      }
      E1[q] = { t: st[q], k: base * c * (mul || 1) * n, by: p, n };
    }
  }
  kill(m, p) {
    const S3 = this.S;
    m.hp = 0;
    m.stt = 5;
    if (m.af) {
      if (m.af.boom) this.danger(m, m.x, m.z, 3, 1.15, 1.4);
      if (m.af.split) for (let i = 0; i < 2; i++) {
        const q = this.spawn(m.kind, m.lv, m.x, m.z, { r: 1.6, scale: 0.5, dk: (this.dif || EASY).mob * 0.75, inst: m.inst, noscale: 1, noLoot: 1 }), T = this.target(m);
        q.wr = 3;
        if (T) q.thr.set(T, 5);
      }
    }
    this.castNear(m, 80, { t: "mk", m: m.id });
    this.mobs.delete(m.id);
    if (m.K.boss && this.type !== "inst") this.bossDown(m);
    if (!p && !m.dmgBy.size) return;
    const tot = [...m.dmgBy.values()].reduce((a2, b) => a2 + b, 0) || 1, got = /* @__PURE__ */ new Set();
    for (const q of this.players) {
      const s2 = m.dmgBy.get(q.c.id);
      if (s2 && s2 / tot > 0.02) got.add(q);
    }
    for (const q of [...got]) if (q.party) {
      for (const r of q.party.L) if (r.zone === this && d2(r, m) < 60) got.add(r);
    }
    const share = m.K.boss ? 1 : [1, 0.78, 0.66, 0.58, 0.52, 0.48][Math.min(5, got.size - 1)];
    for (const q of got) S3.reward(q, m, share, got.size, this);
  }
  bossDown(m) {
    const S3 = this.S, L2 = [...m.dmgBy].sort((a2, b) => b[1] - a2[1]);
    S3.all({ t: "sys", s: `${m.K.n} \u043F\u043E\u0431\u0435\u0436\u0434\u0451\u043D! \u0411\u043E\u043B\u044C\u0448\u0435 \u0432\u0441\u0435\u0445 \u0443\u0440\u043E\u043D\u0430: ${L2.slice(0, 3).map((q) => S3.nameOf(q[0])).join(", ")}` });
    for (const p of this.players) if (m.dmgBy.has(p.c.id)) {
      p.c.cnt.wb = (p.c.cnt.wb || 0) + 1;
    }
  }
  // ---------- рассылка ----------
  cast(o) {
    const s2 = JSON.stringify(o);
    for (const p of this.players) p.raw(s2);
  }
  castNear(at, r, o) {
    let s2 = null;
    for (const p of this.players) if (Math.hypot(p.x - at.x, p.z - at.z) < r) p.raw(s2 || (s2 = JSON.stringify(o)));
  }
  snap(t) {
    if (!this.players.size) return;
    const P = [...this.players];
    for (const p of P) {
      if (!p.ready) continue;
      let L2 = P.filter((q) => q !== p && Math.hypot(q.x - p.x, q.z - p.z) < 95 && !(q.ef.stealth && q.party !== p.party));
      if (L2.length > 90) {
        L2.sort((a2, b) => d2(a2, p) - d2(b, p));
        L2.length = 90;
      }
      const M3 = [];
      for (const m of this.mobs.values()) if (Math.hypot(m.x - p.x, m.z - p.z) < (m.K.boss ? 130 : 78)) M3.push(m);
      const add2 = [], addM = [], del = [], delM = [];
      const ns = new Set(L2.map((q) => q.id)), nm = new Set(M3.map((q) => q.id));
      for (const q of L2) if (!p.seen.has(q.id) || p.seen.get(q.id) !== q.ver) {
        p.seen.set(q.id, q.ver);
        add2.push(this.S.pub(q));
      }
      for (const id of p.seen.keys()) if (!ns.has(id)) {
        p.seen.delete(id);
        del.push(id);
      }
      for (const m of M3) if (!p.seenM.has(m.id)) {
        p.seenM.add(m.id);
        addM.push(this.mobInfo(m));
      }
      for (const id of p.seenM) if (!nm.has(id)) {
        p.seenM.delete(id);
        delM.push(id);
      }
      if (add2.length || addM.length || del.length || delM.length) p.raw(JSON.stringify({ t: "ent", a: add2.length ? add2 : void 0, m: addM.length ? addM : void 0, d: del.length ? del : void 0, dm: delM.length ? delM : void 0 }));
      p.rawB(encSnap(t, L2.map((q) => ({ id: q.id, x: q.x, y: q.y, z: q.z, yaw: q.yaw, sp: q.sp, f: q.f & ~F.dead | (q.dead ? F.dead : 0), hp: q.hp, hpMax: q.cs.hp, st: q.lvlB })), M3));
    }
  }
  // ---------- инстанс ----------
  instStart() {
    this.stage = -1;
    this.nextStage();
  }
  partyN() {
    return Math.max(1, this.players.size);
  }
  nextStage() {
    const I = this.I;
    this.stage++;
    if (I.tower) return this.towerFloor();
    const s2 = I.st[this.stage];
    if (!s2 && this.iid === "hive" && this.shards()) {
      this.stage--;
      return this.nextStage();
    }
    if (!s2) return this.done();
    this.go = 0;
    this.cast({ t: "stage", i: this.stage, n: I.st.length, s: s2.t, at: s2.at });
    this.cur = s2;
  }
  fill(s2) {
    if (!this.I.tower) return this.fillHard(s2);
    const I = this.I, n = this.partyN(), k = 1 + (n - 1) * 0.3, DQ = this.dif = difTower(this.stage + 1);
    this.go = 1;
    const lv = this.lv;
    for (const [m, c] of s2.m) {
      const cnt = MOBS3[m].boss ? c : Math.round(c * (1 + (n - 1) * 0.22));
      for (let i = 0; i < cnt; i++) {
        const q = this.spawn(m, lv, s2.at[0], s2.at[1], { r: s2.r || 5, scale: MOBS3[m].boss ? (1 + (n - 1) * 0.62) * DQ.bhp : k * DQ.hp, dk: MOBS3[m].boss ? DQ.boss : DQ.mob, inst: 1, noscale: 1 });
        q.wr = 3;
      }
    }
    if (s2.boss) {
      const q = this.spawn(s2.boss, lv + 1, s2.at[0], s2.at[1], { r: 0.5, scale: (1 + (n - 1) * 0.62) * DQ.bhp, dk: DQ.boss, inst: 1, noscale: 1 });
      q.yaw = 0;
      this.bossId = q.id;
    }
  }
  instTick(dt) {
    this.time = (this.time || 0) + dt;
    if (this.over) {
      this.over -= dt;
      if (this.over <= 0) {
        for (const p of [...this.players]) this.S.leaveInst(p);
        this.S.closeZone(this);
      }
      return;
    }
    if (this.time > this.I.time) {
      this.cast({ t: "sys", s: "\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E. \u0418\u043D\u0441\u0442\u0430\u043D\u0441 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F." });
      this.over = 4;
      return;
    }
    if (this.wait > 0) {
      this.wait -= dt;
      if (this.wait <= 0) this.nextStage();
      return;
    }
    this.acidTick(dt);
    const s2 = this.cur;
    if (!s2) return;
    if (!this.go) {
      if (I_near(this, s2)) this.fill(s2);
    } else if (this.diffTick(dt), this.dungTick(dt), !(this.res && this.res.length) && ![...this.mobs.values()].some((m) => m.inst)) {
      for (const m of [...this.mobs.values()]) this.mobs.delete(m.id);
      this.cur = null;
      this.wait = this.I.tower ? 3 : 1.6;
      if (this.I.tower) this.floorDone();
    }
  }
  towerFloor() {
    const f = this.stage + 1, n = Math.min(9, 3 + Math.floor(f / 3)), boss = f % 5 === 0;
    this.lv = Math.min(60, this.base + Math.floor(f * 0.8));
    const T = TOWER[Math.min(TOWER.length - 1, Math.floor((this.lv - 1) / 4))];
    const m = boss ? [] : T.map((k, i) => [k, Math.ceil((n - i) / T.length) + (i ? 0 : 1)]).filter((q) => q[1] > 0);
    this.cur = { t: "\u042D\u0442\u0430\u0436 " + f, at: [0, -3], r: 9, m, boss: boss ? TBOSS[Math.min(TBOSS.length - 1, Math.floor(this.lv / 5) - 1 + ri(0, 1))] || "b_golem" : null };
    this.go = 0;
    this.cast({ t: "stage", i: f - 1, n: 0, s: "\u042D\u0442\u0430\u0436 " + f + (boss ? ": \u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C" : ""), at: [0, -3], tower: 1 });
    this.fill(this.cur);
  }
  floorDone() {
    const f = this.stage + 1;
    for (const p of this.players) {
      if (f > (p.c.cnt.floor || 0)) p.c.cnt.floor = f;
      if (f % 5 === 0) this.S.first(p, "floor:" + f);
      this.S.gain(p, mobXP(this.lv) * (4 + f * 0.5), Math.round(mobCoin(this.lv) * (4 + f * 0.4)));
      this.S.quest(p, "do", "floor", f, 1);
      if (f % 5 === 0) this.S.chest(p, this.lv, 2);
      if (!p.dead) this.S.heal(p, p, p.cs.hp * 0.35, 1);
    }
    this.S.board("tower");
  }
  done() {
    const S3 = this.S, I = this.I, n = this.players.size, dp = Math.round(mobXP(this.lv) * 14 * (this.hard ? 2.4 : 1.25));
    this.over = 45;
    this.cast({ t: "instdone", id: this.iid, time: Math.round(this.time), n: I.n, hard: this.hard });
    for (const p of this.players) {
      S3.gain(p, dp, Math.round(mobCoin(this.lv) * 26 * (this.hard ? 2.4 : 1.25)));
      S3.chest(p, this.lv, this.hard ? 5 : 2);
      p.c.cnt.insts++;
      if (n === 1) p.c.cnt.soloInst = (p.c.cnt.soloInst || 0) + 1;
      p.c.style.inst++;
      S3.quest(p, "inst", this.iid, 1);
      S3.quest(p, "do", "inst", 1);
      S3.duty(p, "inst", 1);
      S3.clanPt(p, 25);
      S3.sealGain(p, 15);
      S3.favour(p, 10);
      S3.first(p, "inst:" + this.iid);
    }
  }
};
Object.assign(Zone.prototype, zoneFight, zoneDiff, zoneDung);
var I_near = (Z2, s2) => {
  for (const p of Z2.players) if (!p.dead && Math.hypot(p.x - s2.at[0], p.z - s2.at[1]) < Math.max(9, (s2.r || 4) + 7)) return true;
  return false;
};

// server/school.js
var school = {
  school(p, m, V, o) {
    if (o.echo) return;
    const now = this.now, F3 = fsOf(p.c), Z2 = p.zone;
    if (!F3.w && !F3.b && !F3.e) return;
    const hurt = (q, v, extra) => {
      if (q.hp > 0 && !(q.st === "ret")) Z2.hurt(q, p, Math.max(1, Math.round(v)), Object.assign({ dot: "fs" }, extra));
    }, near2 = (r, n) => [...Z2.mobs.values()].filter((q) => q !== m && q.hp > 0 && d2(q, m) < r + q.K.rad).slice(0, n);
    if (F3.b && now - (p.fsT || -99) > 8 && now - (p.fsB || -99) > 14) this.beast(p, F3.b);
    p.fsT = now;
    const on = p.beast && p.beast.end > now ? p.beast.k : "";
    if (on === "dragon") Z2.effect(m, p, { burn: 3 });
    if (on === "snake") Z2.effect(m, p, { poison: 4 });
    if (on === "monkey") {
      p.zone.castNear(m, 40, { t: "fxp", p: p.id, k: "ape" });
      hurt(m, V * 0.35);
    }
    if (F3.w === "lone") for (const q of near2(2.8, 5)) hurt(q, V * 0.35);
    if (F3.w === "guile" && Math.random() < 0.15) Z2.effect(m, p, { bleed: 4 });
    const k = F3.w === "storm" ? 2 : 1;
    p.fsN = (p.fsN || 0) + 1;
    if (F3.e === "fire" && p.fsN % 5 === 0) Z2.effect(m, p, { burn: 3 + k }, k);
    if (F3.e === "bolt" && p.fsN % 6 === 0) {
      const L2 = near2(6, 2 + k);
      if (L2.length) {
        this.zcast(Z2, m, { t: "pk", p: p.id, k: "spark", m: [m.id, ...L2.map((q) => q.id)] });
        for (const q of L2) hurt(q, V * 0.45 * k);
      }
    }
    if (F3.e === "air" && !m.K.boss && p.fsN % 3 === 0) {
      const a2 = Math.atan2(m.x - p.x, m.z - p.z), q = 5 * k / (m.K.rad * 1.6 + 0.5);
      m.kv = [Math.sin(a2) * q, Math.cos(a2) * q];
    }
    if (F3.e === "earth") Z2.poise(m, p, 5 * k);
  },
  beast(p, k) {
    const now = this.now, t = BEASTS[k][4];
    p.beast = { k, end: now + t };
    p.fsB = now;
    if (k === "mongoose") p.evade = { t: now + t, k: 0.5 };
    const B2 = { tiger: { dmg: 1 }, bear: { def: 0.4 }, dragon: { dmg: 0.08 }, snake: { dmg: 0.08 }, monkey: { dmg: 0.05 }, mongoose: { spd: 0.1 }, owl: { spd: 0.05 } }[k];
    if (k === "owl") {
      p.ef.regen = { v: 0.02, end: now + t };
      p.mp = Math.min(p.cs.mp, p.mp + p.cs.mp * 0.25);
      p.dirtyV = 1;
    }
    this.buff(p, B2, t, "beast_" + k, p);
    this.castSeen(p, { t: "fxp", p: p.id, k: "beast", s: k });
  },
  mantra(p, s2) {
    const k = fsOf(p.c).m || "doom", now = this.now, t = s2.t, pw = s2.party && p.party ? p.party.L.filter((q) => q.zone === p.zone && !q.dead && d2(q, p) < 14) : [p];
    this.castSeen(p, { t: "fxp", p: p.id, k: "mantra", s: k });
    for (const q of pw) {
      if (k === "rest") {
        q.mp = Math.min(q.cs.mp, q.mp + q.cs.mp * 0.33);
        q.dirtyV = 1;
        this.buff(q, { spd: 0.08 }, t, "mantra", p);
      } else if (k === "heal") this.heal(q, p, q.cs.hp * 0.3);
      else if (k === "pay") q.guard = { t: now + t, k: 0.1, ret: 0.33 };
      else if (k === "sway") q.evade = { t: now + t, k: 0.33 };
      else if (k === "haste") this.buff(q, { spd: 0.3 }, t, "mantra", p);
      else if (k === "doom") this.buff(q, { dmg: 0.3 }, t, "mantra", p);
    }
    if (k === "curse") {
      for (const m of p.zone.mobs.values()) if (m.hp > 0 && d2(m, p) < 8 + m.K.rad) p.zone.effect(m, p, { weak: t, slow: t * 0.6 });
    }
  }
};

// server/server.js
var import_http = __toESM(require("http"));
var import_fs2 = __toESM(require("fs"));
var import_path2 = __toESM(require("path"));
var import_crypto2 = __toESM(require("crypto"));

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// server/db.js
var import_fs = __toESM(require("fs"));
var import_path = __toESM(require("path"));
var import_crypto = __toESM(require("crypto"));
var DB = class {
  constructor(dir) {
    this.dir = dir;
    import_fs.default.mkdirSync(import_path.default.join(dir, "chars"), { recursive: true });
    this.acc = this.read("accounts.json", {});
    this.meta = this.read("meta.json", { nextChar: 1, nextClan: 1, nextLot: 1, clans: {}, lots: {}, names: {}, bans: {}, pm: {}, boards: {} });
    this.chars = /* @__PURE__ */ new Map();
    this.dirty = /* @__PURE__ */ new Set();
    this.flags = {};
  }
  read(f, d) {
    const p = import_path.default.join(this.dir, f);
    for (const q of [p, p + ".bak"]) try {
      return JSON.parse(import_fs.default.readFileSync(q, "utf8"));
    } catch (e) {
    }
    return d;
  }
  write(f, o) {
    const p = import_path.default.join(this.dir, f);
    import_fs.default.writeFileSync(p + ".tmp", JSON.stringify(o));
    try {
      import_fs.default.copyFileSync(p, p + ".bak");
    } catch (e) {
    }
    import_fs.default.renameSync(p + ".tmp", p);
  }
  char(id) {
    if (this.chars.has(id)) return this.chars.get(id);
    const c = this.read("chars/" + id + ".json", null);
    if (c) this.chars.set(id, c);
    return c;
  }
  touch(c) {
    this.dirty.add(c.id);
  }
  touchA() {
    this.flags.acc = 1;
  }
  touchM() {
    this.flags.meta = 1;
  }
  flush() {
    for (const id of this.dirty) {
      const c = this.chars.get(id);
      if (c) try {
        this.write("chars/" + id + ".json", c);
      } catch (e) {
        console.error("\u0437\u0430\u043F\u0438\u0441\u044C", id, e.message);
      }
    }
    this.dirty.clear();
    if (this.flags.acc) {
      this.flags.acc = 0;
      this.write("accounts.json", this.acc);
    }
    if (this.flags.meta) {
      this.flags.meta = 0;
      this.write("meta.json", this.meta);
    }
  }
};
var hash = (s2, salt) => import_crypto.default.scryptSync(String(s2), salt, 32).toString("hex");
var token = () => import_crypto.default.randomBytes(24).toString("hex");
var same = (a2, b) => {
  const x = Buffer.from(a2), y = Buffer.from(b);
  return x.length === y.length && import_crypto.default.timingSafeEqual(x, y);
};

// server/social.js
var { ITEMS: ITEMS4 } = data_exports;
var clean = (s2, n = 200) => String(s2 ?? "").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
var HEX = /^#[0-9a-f]{6}$/i;
var social_default = {
  find(n) {
    const id = this.db.meta.names[String(n || "").trim().toLowerCase()];
    return id ? this.db.char(id) : null;
  },
  mini(id) {
    const c = this.db.char(id), p = this.byChar.get(id);
    return c ? { id, n: c.n, lvl: c.lvl, cls: c.cls, on: p ? 1 : 0, z: p && p.zone ? p.zone.type === "inst" ? "inst" : p.zone.id : "", last: c.last || 0, v: c.pv || 0 } : { id, n: "\u2014", lvl: 0 };
  },
  came(p) {
    const c = p.c;
    this.friends(p);
    for (const id of c.fr) {
      const q = this.byChar.get(id);
      if (q) {
        this.send(q, { t: "fr1", f: this.mini(c.id) });
      }
    }
    this.clanSend(p);
    if (c.mail.length) this.send(p, { t: "mail", L: c.mail });
    if (this.db.meta.clans[c.clan]) this.clanAll(this.db.meta.clans[c.clan], { t: "clon", id: c.id, on: 1 });
    this.send(p, { t: "on", n: this.byChar.size });
  },
  gone(p) {
    const c = p.c;
    for (const id of c.fr) {
      const q = this.byChar.get(id);
      if (q) this.send(q, { t: "fr1", f: this.mini(c.id) });
    }
    if (p.party) this.partyOut(p);
    if (p.duel) this.duelEnd(p.duel, p);
    const k = this.db.meta.clans[c.clan];
    if (k) this.clanAll(k, { t: "clon", id: c.id, on: 0 });
    if (p.zone && p.zone.type === "inst") {
      const b = p.back || ["n_market", 0, 26];
      c.z = b[0];
      c.x = b[1];
      c.zz = b[2];
    }
  },
  // ---------- чат ----------
  m_chat(p, m) {
    const s2 = clean(m.s, 240), c = p.c;
    if (!s2) return;
    if (s2[0] === "/") return this.command(p, s2.slice(1));
    if (c.mute > Date.now()) return this.err(p, "\u0427\u0430\u0442 \u0434\u043B\u044F \u0432\u0430\u0441 \u0437\u0430\u043A\u0440\u044B\u0442 \u0435\u0449\u0451 " + Math.ceil((c.mute - Date.now()) / 6e4) + " \u043C\u0438\u043D.");
    p.ch = (p.ch || []).filter((t) => this.now - t < 8);
    if (p.ch.length >= 5) return this.err(p, "\u041D\u0435 \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E");
    p.ch.push(this.now);
    const k = c.clan && this.db.meta.clans[c.clan], o = { t: "chat", c: m.c, s: s2, from: c.id, n: c.n, l: c.lvl, tag: k ? k.tag : void 0, col: k ? k.col : void 0, p: p.id };
    c.style.chat++;
    if (m.c === "say") {
      for (const q of p.zone.players) if (Math.hypot(q.x - p.x, q.z - p.z) < 45 && !q.c.bl.includes(c.id)) this.send(q, o);
    } else if (m.c === "world" || m.c === "trade") {
      if ((p.wT || 0) > this.now) return this.err(p, "\u0412 \u043E\u0431\u0449\u0438\u0439 \u0447\u0430\u0442 \u2014 \u0440\u0430\u0437 \u0432 \u0442\u0440\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u044B");
      p.wT = this.now + 3;
      for (const q of this.byChar.values()) if (!q.c.bl.includes(c.id)) this.send(q, o);
    } else if (m.c === "party") {
      if (p.party) for (const q of p.party.L) this.send(q, o);
      else this.err(p, "\u0412\u044B \u043D\u0435 \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435");
    } else if (m.c === "clan") {
      if (k) {
        k.log = k.log || [];
        this.clanAll(k, o);
        k.chat = (k.chat || []).concat([[c.n, s2, Date.now()]]).slice(-40);
        this.db.touchM();
        this.duty(p, "chat", 1);
      } else this.err(p, "\u0412\u044B \u043D\u0435 \u0432 \u043A\u043B\u0430\u043D\u0435");
    } else if (m.c === "pm") this.pm(p, m.to, s2);
  },
  pm(p, to, s2) {
    const c = p.c, q = this.db.char(to) || this.find(to);
    if (!q || q.id === c.id) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    if (q.bl.includes(c.id)) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F");
    if (c.bl.includes(q.id)) return this.err(p, "\u0412\u044B \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u044D\u0442\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430");
    const key = [c.id, q.id].sort((a2, b) => a2 - b).join("_"), L2 = (this.db.meta.pm[key] || []).concat([[c.id, s2, Date.now()]]).slice(-80);
    this.db.meta.pm[key] = L2;
    this.db.touchM();
    const o = { t: "chat", c: "pm", s: s2, from: c.id, n: c.n, l: c.lvl, to: q.id, tn: q.n };
    this.send(p, o);
    const w = this.byChar.get(q.id);
    if (w) this.send(w, o);
    else {
      q.unr = q.unr || {};
      q.unr[c.id] = (q.unr[c.id] || 0) + 1;
      this.db.touch(q);
    }
  },
  m_pmh(p, m) {
    const key = [p.c.id, m.id].sort((a2, b) => a2 - b).join("_");
    if (p.c.unr) {
      delete p.c.unr[m.id];
      this.db.touch(p.c);
    }
    this.send(p, { t: "pmh", id: m.id, L: this.db.meta.pm[key] || [], f: this.mini(m.id) });
  },
  // ---------- друзья ----------
  friends(p) {
    const c = p.c;
    this.send(p, { t: "fr", L: c.fr.map((id) => this.mini(id)), rq: c.frq.map((id) => this.mini(id)), bl: c.bl.map((id) => this.mini(id)), unr: c.unr || {} });
  },
  m_fadd(p, m) {
    const c = p.c, q = m.id ? this.db.char(m.id) : this.find(m.n);
    if (!q) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    if (q.id === c.id) return this.err(p, "\u042D\u0442\u043E \u0432\u044B");
    if (c.fr.includes(q.id)) return this.err(p, q.n + " \u0443\u0436\u0435 \u0432 \u0434\u0440\u0443\u0437\u044C\u044F\u0445");
    if (q.bl.includes(c.id)) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0437\u0430\u044F\u0432\u043A\u0438");
    if (c.fr.length >= 100) return this.err(p, "\u0421\u043F\u0438\u0441\u043E\u043A \u0434\u0440\u0443\u0437\u0435\u0439 \u043F\u043E\u043B\u043E\u043D");
    if (c.frq.includes(q.id)) return this.m_fyes(p, { id: q.id });
    if (!q.frq.includes(c.id)) q.frq.push(c.id);
    this.db.touch(q);
    const w = this.byChar.get(q.id);
    if (w) {
      this.friends(w);
      this.send(w, { t: "ask", k: "friend", id: c.id, n: c.n, l: c.lvl });
    }
    this.send(p, { t: "sys", s: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430: " + q.n });
  },
  m_fyes(p, m) {
    const c = p.c, q = this.db.char(m.id);
    if (!q || !c.frq.includes(m.id)) return;
    c.frq = c.frq.filter((x) => x !== m.id);
    if (!c.fr.includes(q.id)) c.fr.push(q.id);
    if (!q.fr.includes(c.id)) q.fr.push(c.id);
    q.frq = q.frq.filter((x) => x !== c.id);
    this.db.touch(c);
    this.db.touch(q);
    this.friends(p);
    this.quest(p, "do", "friend", 1);
    this.achv(p);
    const w = this.byChar.get(q.id);
    if (w) {
      this.friends(w);
      this.quest(w, "do", "friend", 1);
      this.achv(w);
      this.send(w, { t: "sys", s: c.n + " \u0442\u0435\u043F\u0435\u0440\u044C \u0432\u0430\u0448 \u0434\u0440\u0443\u0433" });
    }
  },
  m_fno(p, m) {
    p.c.frq = p.c.frq.filter((x) => x !== m.id);
    this.db.touch(p.c);
    this.friends(p);
  },
  m_fdel(p, m) {
    const c = p.c, q = this.db.char(m.id);
    c.fr = c.fr.filter((x) => x !== m.id);
    if (q) {
      q.fr = q.fr.filter((x) => x !== c.id);
      this.db.touch(q);
      const w = this.byChar.get(q.id);
      if (w) this.friends(w);
    }
    this.db.touch(c);
    this.friends(p);
  },
  m_block(p, m) {
    const c = p.c, q = this.db.char(m.id);
    if (!q || q.id === c.id) return;
    if (c.bl.includes(q.id)) c.bl = c.bl.filter((x) => x !== q.id);
    else {
      c.bl.push(q.id);
      if (c.fr.includes(q.id)) this.m_fdel(p, m);
    }
    this.db.touch(c);
    this.friends(p);
  },
  // иконка персонажа: рисует сам клиент, сервер хранит и раздаёт
  m_pic(p, m) {
    if (typeof m.d !== "string" || m.d.length > 16e3 || !/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(m.d)) return;
    p.c.pic = m.d;
    p.c.pv = (p.c.pv || 0) + 1;
    this.db.touch(p.c);
    this.send(p, { t: "pics", L: [[p.c.id, p.c.pv, m.d]] });
  },
  m_pics(p, m) {
    if (!Array.isArray(m.ids)) return;
    const L2 = [];
    for (const id of m.ids.slice(0, 24)) {
      const c = this.db.char(id);
      if (c) L2.push([id, c.pv || 0, c.pic || ""]);
    }
    this.send(p, { t: "pics", L: L2 });
  },
  m_who(p, m) {
    const c = m.id ? this.db.char(m.id) : this.find(m.n);
    if (!c) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    const k = this.db.meta.clans[c.clan], w = this.byChar.get(c.id);
    this.send(p, { t: "who", id: c.id, n: c.n, fn: c.fn, ln: c.ln, lvl: c.lvl, cls: c.cls, sub: c.sub, look: c.look, eq: this.pubEq(c), clan: k ? { id: k.id, n: k.n, tag: k.tag, col: k.col, em: k.em, role: (k.m.find((x) => x.id === c.id) || {}).r } : null, ti: c.title, ach: c.ach.length, on: w ? 1 : 0, kills: c.style.kills, insts: c.cnt.insts || 0, floor: c.cnt.floor || 0, duel: c.style.pvpw, gs: w ? Math.round(w.cs.pow + w.cs.hp / 10) : 0, fr: p.c.fr.includes(c.id) ? 1 : 0, bl: p.c.bl.includes(c.id) ? 1 : 0 });
  },
  m_people(p, m) {
    const L2 = [...this.byChar.values()].filter((q) => q !== p && (!m.q || q.c.n.toLowerCase().includes(String(m.q).toLowerCase()))).slice(0, 60).map((q) => Object.assign(this.mini(q.c.id), { pt: q.party ? q.party.L.length : 0 }));
    this.send(p, { t: "people", L: L2, n: this.byChar.size });
  },
  // ---------- команда ----------
  partySend(G) {
    const L2 = G.L.map((q) => ({ p: q.id, id: q.c.id, n: q.c.n, l: q.c.lvl, cls: q.c.cls, hp: Math.round(q.hp), mx: q.cs.hp, z: q.zone.id, x: Math.round(q.x), zz: Math.round(q.z), d: q.dead ? 1 : 0, pv: q.c.pv || 0 }));
    for (const q of G.L) this.send(q, { t: "party", lead: G.lead.c.id, L: L2 });
  },
  m_pinv(p, m) {
    const q = this.byChar.get(m.id);
    if (!q || q === p) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438");
    if (q.party) return this.err(p, q.c.n + " \u0443\u0436\u0435 \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435");
    if (q.c.bl.includes(p.c.id)) return;
    if (p.party && p.party.lead !== p) return this.err(p, "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0435\u0442 \u0433\u043B\u0430\u0432\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u044B");
    if (p.party && p.party.L.length >= 5) return this.err(p, "\u0412 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u0443\u0436\u0435 \u043F\u044F\u0442\u0435\u0440\u043E");
    q.pask = { p, t: this.now + 60 };
    this.send(q, { t: "ask", k: "party", id: p.c.id, n: p.c.n, l: p.c.lvl });
    this.send(p, { t: "sys", s: "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: " + q.c.n });
  },
  m_pyes(p) {
    const a2 = p.pask;
    p.pask = null;
    if (!a2 || a2.t < this.now || p.party || a2.p.off) return this.err(p, "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u043E");
    let G = a2.p.party;
    if (!G) {
      G = { L: [a2.p], lead: a2.p };
      a2.p.party = G;
    }
    if (G.L.length >= 5) return this.err(p, "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u043B\u043D\u0430");
    G.L.push(p);
    p.party = G;
    for (const q of G.L) {
      q.ver++;
      this.send(q, { t: "sys", s: p.c.n + " \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435" });
    }
    this.partySend(G);
  },
  partyOut(p) {
    const G = p.party;
    if (!G) return;
    G.L = G.L.filter((q) => q !== p);
    p.party = null;
    this.send(p, { t: "party", L: [] });
    if (G.lead === p) G.lead = G.L[0];
    if (G.L.length < 2) {
      for (const q of G.L) {
        q.party = null;
        this.send(q, { t: "party", L: [] });
      }
      G.L = [];
    } else {
      for (const q of G.L) this.send(q, { t: "sys", s: p.c.n + " \u043F\u043E\u043A\u0438\u0434\u0430\u0435\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443" });
      this.partySend(G);
    }
  },
  m_pout(p) {
    this.partyOut(p);
  },
  m_pkick(p, m) {
    const G = p.party, q = this.byChar.get(m.id);
    if (G && G.lead === p && q && q.party === G && q !== p) this.partyOut(q);
  },
  m_plead(p, m) {
    const G = p.party, q = this.byChar.get(m.id);
    if (G && G.lead === p && q && q.party === G) {
      G.lead = q;
      this.partySend(G);
    }
  },
  socTick(dt, n) {
    if (n % 20 === 7) {
      const S3 = /* @__PURE__ */ new Set();
      for (const p of this.byChar.values()) if (p.party && !S3.has(p.party)) {
        S3.add(p.party);
        this.partySend(p.party);
      }
    }
    if (n % 1200 === 11) {
      const now = Date.now();
      for (const id in this.db.meta.lots) {
        const l = this.db.meta.lots[id];
        if (l.end < now) {
          delete this.db.meta.lots[id];
          this.db.touchM();
          this.mailTo(l.s, "\u0422\u043E\u0440\u0433\u0438", "\u041B\u043E\u0442 \u043D\u0435 \u043D\u0430\u0448\u0451\u043B \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044F", 0, l.it);
        }
      }
      for (const k of Object.values(this.db.meta.clans)) if (k.war && k.war.end < now) this.warEnd(k);
      this.all({ t: "on", n: this.byChar.size });
    }
  },
  // ---------- дуэли ----------
  m_duel(p, m) {
    const q = this.byChar.get(m.id);
    if (!q || q === p || q.zone !== p.zone || q.dead || p.dead) return this.err(p, "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u0434\u0430\u043B\u0435\u043A\u043E");
    if (p.duel || q.duel) return this.err(p, "\u041A\u0442\u043E-\u0442\u043E \u0443\u0436\u0435 \u0441\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F");
    q.dask = { p, t: this.now + 30 };
    this.send(q, { t: "ask", k: "duel", id: p.c.id, n: p.c.n, l: p.c.lvl });
    this.send(p, { t: "sys", s: "\u0412\u044B\u0437\u043E\u0432 \u0431\u0440\u043E\u0448\u0435\u043D: " + q.c.n });
  },
  m_dyes(p) {
    const a2 = p.dask;
    p.dask = null;
    if (!a2 || a2.t < this.now || a2.p.off || a2.p.duel || p.duel || a2.p.zone !== p.zone) return this.err(p, "\u0412\u044B\u0437\u043E\u0432 \u0443\u0441\u0442\u0430\u0440\u0435\u043B");
    const f = { a: a2.p, b: p, t: this.now + 4, on: false, end: this.now + 184 };
    a2.p.duel = p.duel = f;
    this.duels = (this.duels || []).concat(f);
    for (const q of [f.a, f.b]) {
      q.hp0 = q.hp;
      q.hp = q.cs.hp;
      q.dirtyV = 1;
      const o = q === f.a ? f.b : f.a;
      this.send(q, { t: "duel", on: 0, id: o.id, n: o.c.n, sec: 4 });
    }
  },
  duelTick(f) {
    if (!f.on && this.now > f.t) {
      f.on = true;
      for (const q of [f.a, f.b]) this.send(q, { t: "duel", on: 1, id: (q === f.a ? f.b : f.a).id });
    }
    if (this.now > f.end || Math.hypot(f.a.x - f.b.x, f.a.z - f.b.z) > 60 || f.a.zone !== f.b.zone) this.duelEnd(f, null);
  },
  duelEnd(f, l) {
    if (!f || f.over) return;
    f.over = 1;
    this.duels = (this.duels || []).filter((q) => q !== f);
    const w = l ? l === f.a ? f.b : f.a : null;
    for (const q of [f.a, f.b]) {
      q.duel = null;
      if (!q.off) {
        this.send(q, { t: "duel", end: 1, win: w ? w === q ? 1 : 0 : 2, n: w ? w.c.n : "" });
        q.hp = Math.max(q.hp, q.cs.hp * 0.5);
        q.dirtyV = 1;
      }
    }
    if (w && w.c && l.c) {
      const last = w.c.dl = w.c.dl || {};
      const k = l.c.id, d = Date.now();
      if (!last[k] || d - last[k] > 6e5) {
        last[k] = d;
        w.c.style.pvpw++;
        this.gain(w, mobXP(l.c.lvl) * 6, 10 + l.c.lvl * 3);
        this.clanPt(w, 6);
      }
      this.quest(w, "do", "duel", 1);
      this.duty(w, "duel", 1);
      this.achv(w);
      this.board("duel");
      for (const q of w.zone.players) if (Math.hypot(q.x - w.x, q.z - w.z) < 50) this.send(q, { t: "sys", s: `${w.c.n} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 ${l.c.n} \u0432 \u0434\u0443\u044D\u043B\u0438` });
    }
  },
  // ---------- кланы ----------
  clanOf(p) {
    return this.db.meta.clans[p.c.clan];
  },
  clanAll(k, o) {
    const s2 = JSON.stringify(o);
    for (const m of k.m) {
      const p = this.byChar.get(m.id);
      if (p) p.raw(s2);
    }
  },
  roles(k) {
    return k.roles || ROLES;
  },
  right(p, r) {
    const k = this.clanOf(p);
    if (!k) return false;
    const m = k.m.find((x) => x.id === p.c.id), R = m && this.roles(k).find((x) => x.id === m.r);
    return !!R && R.r.includes(r);
  },
  clanSend(p) {
    const k = this.clanOf(p);
    if (!k) {
      if (p.c.clan) {
        p.c.clan = 0;
        this.db.touch(p.c);
      }
      return this.send(p, { t: "clan", c: null });
    }
    const day = this.week();
    this.send(p, { t: "clan", c: { id: k.id, n: k.n, tag: k.tag, col: k.col, em: k.em, lvl: k.lvl, pt: k.pt, bank: k.bank, vault: k.vault || [], motd: k.motd, m: k.m.map((x) => Object.assign({}, x, this.mini(x.id), { d: this.dutyOf(k, x, day) })), roles: this.roles(k), log: (k.log || []).slice(-30), chat: k.chat || [], ap: (k.ap || []).map((id) => this.mini(id)), open: k.open ? 1 : 0, war: k.war && { n: k.war.n, end: k.war.end, a: k.war.a, b: k.war.b }, wins: k.wins || 0 } });
  },
  week() {
    const d = /* @__PURE__ */ new Date(), a2 = Date.UTC(d.getUTCFullYear(), 0, 1);
    return d.getUTCFullYear() + "-" + Math.floor((d - a2) / 6048e5);
  },
  dutyOf(k, x, w) {
    const R = this.roles(k).find((r) => r.id === x.r) || {}, D1 = x.duty || R.duty;
    if (x.dw !== w) {
      x.dw = w;
      x.dv = 0;
      x.dd = 0;
    }
    return D1 ? { k: D1[0], n: D1[1], s: D1[2], v: x.dv || 0, done: x.dd || 0 } : null;
  },
  duty(p, kind, n) {
    const k = this.clanOf(p);
    if (!k) return;
    const x = k.m.find((m) => m.id === p.c.id);
    if (!x) return;
    const d = this.dutyOf(k, x, this.week());
    if (!d || d.k !== kind || d.done) return;
    x.dv = Math.min(d.n, (x.dv || 0) + n);
    this.db.touchM();
    if (x.dv >= d.n) {
      x.dd = 1;
      x.pt = (x.pt || 0) + 60;
      k.pt += 60;
      this.gain(p, xpNeed(p.c.lvl) * 0.15, 40 + p.c.lvl * 10);
      this.give(p, "p_xp", 1);
      this.clog(k, p.c.n + " \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043E\u0431\u044F\u0437\u0430\u043D\u043D\u043E\u0441\u0442\u0438 \u043D\u0435\u0434\u0435\u043B\u0438");
      this.clanAll(k, { t: "sys", s: p.c.n + " \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043A\u043B\u0430\u043D\u043E\u0432\u0443\u044E \u043E\u0431\u044F\u0437\u0430\u043D\u043D\u043E\u0441\u0442\u044C" });
      this.clanLvl(k);
    }
  },
  clog(k, s2) {
    k.log = (k.log || []).concat([[Date.now(), s2]]).slice(-60);
    this.db.touchM();
  },
  clanPt(p, n) {
    const k = this.clanOf(p);
    if (!k) return;
    const x = k.m.find((m) => m.id === p.c.id);
    if (!x) return;
    x.pt = (x.pt || 0) + n;
    k.pt += n;
    p.cptA = (p.cptA || 0) + n;
    if (p.cptA >= 5) {
      this.duty(p, "cpt", p.cptA);
      this.quest(p, "do", "cpt", p.cptA);
      p.cptA = 0;
    }
    this.db.touchM();
  },
  clanLvl(k) {
  },
  clanUpd(k) {
    this.db.touchM();
    for (const m of k.m) {
      const p = this.byChar.get(m.id);
      if (p) {
        this.clanSend(p);
      }
    }
  },
  m_cnew(p, m) {
    const c = p.c, n = clean(m.n, 24), tag = clean(m.tag, 4), M3 = this.db.meta;
    if (c.clan) return this.err(p, "\u0412\u044B \u0443\u0436\u0435 \u0432 \u043A\u043B\u0430\u043D\u0435");
    if (c.lvl < 5) return this.err(p, "\u041A\u043B\u0430\u043D \u043C\u043E\u0436\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0441 5 \u0443\u0440\u043E\u0432\u043D\u044F");
    if (n.length < 3 || !/^[\p{L}\p{N}]{2,4}$/u.test(tag)) return this.err(p, "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u0442 3 \u0431\u0443\u043A\u0432, \u043C\u0435\u0442\u043A\u0430 \u2014 2\u20134 \u0431\u0443\u043A\u0432\u044B");
    if (Object.values(M3.clans).some((k) => k.n.toLowerCase() === n.toLowerCase() || k.tag.toLowerCase() === tag.toLowerCase())) return this.err(p, "\u0422\u0430\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043C\u0435\u0442\u043A\u0430 \u0437\u0430\u043D\u044F\u0442\u044B");
    if (c.coins < CLAN_COST) return this.err(p, "\u041D\u0443\u0436\u043D\u043E " + coins(CLAN_COST));
    c.coins -= CLAN_COST;
    const id = M3.nextClan++;
    M3.clans[id] = { id, n, tag, col: HEX.test(m.col) ? m.col : "#c8a040", em: Math.max(0, Math.min(15, m.em | 0)), lvl: 1, pt: 0, bank: 0, vault: [], motd: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C!", m: [{ id: c.id, r: "head", j: Date.now(), pt: 0 }], log: [], ap: [], open: 0 };
    c.clan = id;
    p.ver++;
    this.clog(M3.clans[id], c.n + " \u043E\u0441\u043D\u043E\u0432\u044B\u0432\u0430\u0435\u0442 \u043A\u043B\u0430\u043D");
    this.self(p, "coins", "clan");
    this.clanSend(p);
    this.quest(p, "do", "clan", 1);
    this.all({ t: "sys", s: `\u041E\u0441\u043D\u043E\u0432\u0430\u043D \u043A\u043B\u0430\u043D \xAB${n}\xBB [${tag}]` });
  },
  joinClan(k, c) {
    if (k.m.length >= CLAN_MAX(k.lvl)) return "\u0412 \u043A\u043B\u0430\u043D\u0435 \u043D\u0435\u0442 \u043C\u0435\u0441\u0442";
    if (c.clan) return "\u0418\u0433\u0440\u043E\u043A \u0443\u0436\u0435 \u0432 \u043A\u043B\u0430\u043D\u0435";
    k.m.push({ id: c.id, r: "new", j: Date.now(), pt: 0 });
    c.clan = k.id;
    k.ap = (k.ap || []).filter((x) => x !== c.id);
    this.db.touch(c);
    this.clog(k, c.n + " \u0432\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0432 \u043A\u043B\u0430\u043D");
    const p = this.byChar.get(c.id);
    if (p) {
      p.ver++;
      this.self(p, "clan");
      this.quest(p, "do", "clan", 1);
      this.send(p, { t: "sys", s: `\u0412\u044B \u0432 \u043A\u043B\u0430\u043D\u0435 \xAB${k.n}\xBB` });
    }
    this.clanUpd(k);
    return "";
  },
  m_cinv(p, m) {
    const k = this.clanOf(p), q = m.id ? this.byChar.get(m.id) : ((c) => c && this.byChar.get(c.id))(this.find(m.n));
    if (!k || !this.right(p, "inv")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u0437\u0432\u0430\u0442\u044C \u0432 \u043A\u043B\u0430\u043D");
    if (!q) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438");
    if (q.c.clan) return this.err(p, q.c.n + " \u0443\u0436\u0435 \u0432 \u043A\u043B\u0430\u043D\u0435");
    q.cask = { k: k.id, t: this.now + 120 };
    this.send(q, { t: "ask", k: "clan", id: p.c.id, n: p.c.n, l: p.c.lvl, cn: k.n });
    this.send(p, { t: "sys", s: "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: " + q.c.n });
  },
  m_cyes(p) {
    const a2 = p.cask;
    p.cask = null;
    const k = a2 && this.db.meta.clans[a2.k];
    if (!k || a2.t < this.now) return this.err(p, "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u043E");
    const e = this.joinClan(k, p.c);
    if (e) this.err(p, e);
  },
  m_capply(p, m) {
    const k = this.db.meta.clans[m.id];
    if (!k || p.c.clan) return;
    if (k.open) {
      const e = this.joinClan(k, p.c);
      if (e) this.err(p, e);
      return;
    }
    k.ap = k.ap || [];
    if (!k.ap.includes(p.c.id)) k.ap.push(p.c.id);
    if (k.ap.length > 40) k.ap.shift();
    this.clanUpd(k);
    this.send(p, { t: "sys", s: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0432 \xAB" + k.n + "\xBB" });
  },
  m_caccept(p, m) {
    const k = this.clanOf(p), c = this.db.char(m.id);
    if (!k || !c || !this.right(p, "inv") || !(k.ap || []).includes(m.id)) return;
    if (!m.y) {
      k.ap = k.ap.filter((x) => x !== m.id);
      return this.clanUpd(k);
    }
    const e = this.joinClan(k, c);
    if (e) this.err(p, e);
  },
  m_cout(p) {
    const k = this.clanOf(p), c = p.c;
    if (!k) return;
    const x = k.m.find((m) => m.id === c.id);
    if (x.r === "head" && k.m.length > 1) return this.err(p, "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0439\u0442\u0435 \u0433\u043B\u0430\u0432\u0435\u043D\u0441\u0442\u0432\u043E");
    k.m = k.m.filter((m) => m.id !== c.id);
    c.clan = 0;
    p.ver++;
    this.clog(k, c.n + " \u043F\u043E\u043A\u0438\u0434\u0430\u0435\u0442 \u043A\u043B\u0430\u043D");
    if (!k.m.length) {
      for (const e of k.vault || []) this.give(p, e.i, e.n || 1);
      if (k.bank) c.coins += k.bank;
      delete this.db.meta.clans[k.id];
    } else this.clanUpd(k);
    this.db.touchM();
    this.self(p, "clan", "coins");
    this.clanSend(p);
  },
  rankOf(k, id) {
    const x = k.m.find((m) => m.id === id);
    return x ? this.roles(k).findIndex((r) => r.id === x.r) : 99;
  },
  m_ckick(p, m) {
    const k = this.clanOf(p);
    if (!k || !this.right(p, "kick") || m.id === p.c.id || this.rankOf(k, m.id) <= this.rankOf(k, p.c.id)) return this.err(p, "\u041D\u0435\u043B\u044C\u0437\u044F \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u044D\u0442\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430");
    k.m = k.m.filter((x) => x.id !== m.id);
    const c = this.db.char(m.id);
    if (c) {
      c.clan = 0;
      this.db.touch(c);
      const q = this.byChar.get(m.id);
      if (q) {
        q.ver++;
        this.self(q, "clan");
        this.clanSend(q);
        this.send(q, { t: "sys", s: "\u0412\u0430\u0441 \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u043B\u0438 \u0438\u0437 \u043A\u043B\u0430\u043D\u0430" });
      }
    }
    this.clog(k, `${p.c.n} \u0438\u0441\u043A\u043B\u044E\u0447\u0430\u0435\u0442 ${c ? c.n : "\u2014"}`);
    this.clanUpd(k);
  },
  m_crole(p, m) {
    const k = this.clanOf(p), R = k && this.roles(k), i = R ? R.findIndex((r) => r.id === m.r) : -1;
    if (!k || i < 0 || !this.right(p, "roles") || m.id === p.c.id) return this.err(p, "\u041D\u0435\u043B\u044C\u0437\u044F \u043D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u044D\u0442\u0443 \u0440\u043E\u043B\u044C");
    const me = this.rankOf(k, p.c.id), x = k.m.find((q) => q.id === m.id);
    if (!x || this.rankOf(k, m.id) <= me) return this.err(p, "\u041D\u0435\u043B\u044C\u0437\u044F \u043C\u0435\u043D\u044F\u0442\u044C \u0440\u043E\u043B\u044C \u044D\u0442\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430");
    if (i === 0) {
      if (me !== 0) return;
      k.m.find((q) => q.id === p.c.id).r = "vice";
    } else if (i <= me) return this.err(p, "\u041D\u0435\u043B\u044C\u0437\u044F \u043D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u0440\u043E\u043B\u044C \u0432\u044B\u0448\u0435 \u0441\u0432\u043E\u0435\u0439");
    x.r = m.r;
    x.duty = null;
    x.dv = 0;
    x.dd = 0;
    this.clog(k, `${this.nameOf(m.id)} \u0442\u0435\u043F\u0435\u0440\u044C ${R[i].n}`);
    this.clanUpd(k);
  },
  m_cduty(p, m) {
    const k = this.clanOf(p), x = k && k.m.find((q2) => q2.id === m.id);
    if (!x || !this.right(p, "duty")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u0440\u0430\u0437\u0434\u0430\u0451\u0442 \u043F\u043E\u0440\u0443\u0447\u0435\u043D\u0438\u044F");
    if (!DUTYN[m.k]) {
      x.duty = null;
    } else x.duty = [m.k, Math.max(1, Math.min(2e4, m.n | 0)), clean(m.s, 80) || void 0];
    x.dv = 0;
    x.dd = 0;
    this.clog(k, `${p.c.n} \u0434\u0430\u0451\u0442 \u043F\u043E\u0440\u0443\u0447\u0435\u043D\u0438\u0435: ${this.nameOf(m.id)}`);
    this.clanUpd(k);
    const q = this.byChar.get(m.id);
    if (q && x.duty) this.send(q, { t: "sys", s: "\u041D\u043E\u0432\u043E\u0435 \u043F\u043E\u0440\u0443\u0447\u0435\u043D\u0438\u0435 \u043A\u043B\u0430\u043D\u0430: " + DUTYN[m.k] + " \u2014 " + x.duty[1] });
  },
  // своя роль: название, описание, права
  m_crset(p, m) {
    const k = this.clanOf(p);
    if (!k || this.rankOf(k, p.c.id) !== 0) return this.err(p, "\u0420\u043E\u043B\u0438 \u043C\u0435\u043D\u044F\u0435\u0442 \u0433\u043B\u0430\u0432\u0430");
    let R = JSON.parse(JSON.stringify(this.roles(k)));
    if (m.del) {
      if (R.length <= 3 || ["head", "new"].includes(m.id)) return;
      R = R.filter((r) => r.id !== m.id);
      for (const x of k.m) if (x.r === m.id) x.r = "new";
    } else {
      const n = clean(m.n, 18);
      if (n.length < 2) return this.err(p, "\u041D\u0430\u0437\u043E\u0432\u0438\u0442\u0435 \u0440\u043E\u043B\u044C");
      const o = { n, d: clean(m.d, 90), r: (Array.isArray(m.rt) ? m.rt : []).filter((q) => RIGHTS[q]), ic: clean(m.ic, 10) || "leaf", duty: DUTYN[m.dk] ? [m.dk, Math.max(1, Math.min(2e4, m.dn | 0))] : void 0 };
      const e = R.find((r) => r.id === m.id);
      if (e) {
        if (e.id === "head") {
          e.n = o.n;
          e.d = o.d;
        } else Object.assign(e, o);
      } else {
        if (R.length >= 14) return this.err(p, "\u0420\u043E\u043B\u0435\u0439 \u0443\u0436\u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E");
        R.splice(R.length - 1, 0, Object.assign({ id: "r" + Date.now().toString(36) }, o));
      }
    }
    k.roles = R;
    this.clog(k, p.c.n + " \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u043E\u043B\u0438");
    this.clanUpd(k);
  },
  m_cmotd(p, m) {
    const k = this.clanOf(p);
    if (!k || !this.right(p, "desc")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435");
    if (m.s !== void 0) k.motd = clean(m.s, 200);
    if (m.open !== void 0) k.open = m.open ? 1 : 0;
    if (HEX.test(m.col || "")) k.col = m.col;
    if (m.em !== void 0) k.em = Math.max(0, Math.min(15, m.em | 0));
    for (const x of k.m) {
      const q = this.byChar.get(x.id);
      if (q) q.ver++;
    }
    this.clanUpd(k);
  },
  m_cbank(p, m) {
    const k = this.clanOf(p), n = m.n | 0, c = p.c;
    if (!k || !n) return;
    if (n > 0) {
      if (c.coins < n) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
      c.coins -= n;
      k.bank += n;
      this.duty(p, "gold", n);
      this.clanPt(p, Math.floor(n / 20));
      this.clog(k, `${c.n} \u0432\u043D\u043E\u0441\u0438\u0442 ${coins(n)}`);
    } else {
      if (!this.right(p, "bank")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u0431\u0435\u0440\u0451\u0442 \u0438\u0437 \u043A\u0430\u0437\u043D\u044B");
      if (k.bank < -n) return this.err(p, "\u0412 \u043A\u0430\u0437\u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435");
      k.bank += n;
      c.coins -= n;
      this.clog(k, `${c.n} \u0431\u0435\u0440\u0451\u0442 \u0438\u0437 \u043A\u0430\u0437\u043D\u044B ${coins(-n)}`);
    }
    this.self(p, "coins");
    this.clanUpd(k);
  },
  m_cvault(p, m) {
    const k = this.clanOf(p), c = p.c;
    if (!k) return;
    k.vault = k.vault || [];
    if (m.put) {
      const i = c.inv.findIndex((e2) => m.k ? e2.k === m.k : e2.i === m.i);
      if (i < 0) return;
      if (k.vault.length >= 40 + k.lvl * 5) return this.err(p, "\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u043F\u043E\u043B\u043D\u043E");
      const e = c.inv[i], n = Math.max(1, Math.min(m.n | 0 || 1, e.n || 1)), it = ITEMS4[e.i];
      if (it.slot) {
        c.inv.splice(i, 1);
        k.vault.push(e);
      } else {
        e.n -= n;
        if (e.n <= 0) c.inv.splice(i, 1);
        const v = k.vault.find((x) => x.i === e.i);
        if (v) v.n += n;
        else k.vault.push({ i: e.i, n });
      }
      this.clog(k, `${c.n} \u043A\u043B\u0430\u0434\u0451\u0442: ${it.n}${n > 1 ? " \xD7" + n : ""}`);
      this.clanPt(p, 2);
    } else {
      if (!this.right(p, "bank")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u0431\u0435\u0440\u0451\u0442 \u0438\u0437 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430");
      const v = k.vault[m.v | 0];
      if (!v) return;
      if (c.inv.length >= 90) return this.err(p, "\u0421\u0443\u043C\u043A\u0430 \u043F\u043E\u043B\u043D\u0430");
      const it = ITEMS4[v.i];
      if (it.slot) {
        k.vault.splice(m.v | 0, 1);
        c.inv.push(v);
      } else {
        const n = Math.min(v.n, Math.max(1, m.n | 0 || v.n));
        v.n -= n;
        if (v.n <= 0) k.vault.splice(m.v | 0, 1);
        this.give(p, v.i, n, 1);
      }
      this.clog(k, `${c.n} \u0431\u0435\u0440\u0451\u0442: ${it.n}`);
    }
    this.self(p, "inv");
    this.clanUpd(k);
  },
  m_cup(p) {
    const k = this.clanOf(p);
    if (!k || !this.right(p, "build")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u0443\u043B\u0443\u0447\u0448\u0430\u0435\u0442 \u043A\u043B\u0430\u043D");
    if (k.lvl >= 10) return;
    const pt = clanNeed(k.lvl), g = clanUp(k.lvl);
    if (k.pt < pt) return this.err(p, "\u041D\u0443\u0436\u043D\u043E " + pt + " \u043E\u0447\u043A\u043E\u0432 \u043A\u043B\u0430\u043D\u0430");
    if (k.bank < g) return this.err(p, "\u0412 \u043A\u0430\u0437\u043D\u0435 \u043D\u0443\u0436\u043D\u043E " + coins(g));
    k.bank -= g;
    k.pt -= pt;
    k.lvl++;
    this.clog(k, "\u041A\u043B\u0430\u043D \u0434\u043E\u0441\u0442\u0438\u0433\u0430\u0435\u0442 " + k.lvl + " \u0443\u0440\u043E\u0432\u043D\u044F");
    this.all({ t: "sys", s: `\u041A\u043B\u0430\u043D \xAB${k.n}\xBB \u2014 ${k.lvl} \u0443\u0440\u043E\u0432\u0435\u043D\u044C!` });
    this.clanUpd(k);
  },
  m_cwar(p, m) {
    const k = this.clanOf(p), e = this.db.meta.clans[m.id];
    if (!k || !e || e === k || !this.right(p, "war")) return this.err(p, "\u0412\u0430\u0448\u0430 \u0440\u043E\u043B\u044C \u043D\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u044F\u0435\u0442 \u0432\u043E\u0439\u043D\u0443");
    if (k.war || e.war) return this.err(p, "\u041A\u0442\u043E-\u0442\u043E \u0443\u0436\u0435 \u0432\u043E\u044E\u0435\u0442");
    if (k.bank < 200) return this.err(p, "\u041D\u0430 \u0432\u043E\u0439\u043D\u0443 \u043D\u0443\u0436\u043D\u043E 2 \u0441\u0435\u0440\u0435\u0431\u0440\u0430 \u0438\u0437 \u043A\u0430\u0437\u043D\u044B");
    k.bank -= 200;
    const end2 = Date.now() + 36e5;
    k.war = { id: e.id, n: e.n, end: end2, a: 0, b: 0 };
    e.war = { id: k.id, n: k.n, end: end2, a: 0, b: 0 };
    this.all({ t: "sys", s: `\xAB${k.n}\xBB \u043E\u0431\u044A\u044F\u0432\u043B\u044F\u0435\u0442 \u0432\u043E\u0439\u043D\u0443 \xAB${e.n}\xBB! \u0427\u0430\u0441 \u0431\u0438\u0442\u0432\u044B \u0437\u0430 \u0441\u0442\u0435\u043D\u0430\u043C\u0438 \u041D\u0438\u0440\u043C\u0430\u0442\u0430.`, big: 1 });
    this.clanUpd(k);
    this.clanUpd(e);
  },
  atWar(a2, b) {
    const k = this.clanOf(a2);
    return !!(k && k.war && k.war.id === b.c.clan);
  },
  pvpKill(a2, b) {
    const k = this.clanOf(a2), e = this.clanOf(b);
    if (k && e && k.war && k.war.id === e.id) {
      k.war.a++;
      e.war.b++;
      this.clanPt(a2, 8);
      this.clanAll(k, { t: "sys", s: `${a2.c.n} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 ${b.c.n}. \u0421\u0447\u0451\u0442 ${k.war.a}:${k.war.b}` });
      this.clanAll(e, { t: "sys", s: `${b.c.n} \u043F\u0430\u043B. \u0421\u0447\u0451\u0442 ${e.war.a}:${e.war.b}` });
    }
  },
  warEnd(k) {
    const w = k.war, e = this.db.meta.clans[w.id];
    k.war = null;
    if (w.a > w.b) {
      k.wins = (k.wins || 0) + 1;
      k.pt += 300;
      k.bank += 300;
    }
    this.clog(k, `\u0412\u043E\u0439\u043D\u0430 \u0441 \xAB${w.n}\xBB \u043E\u043A\u043E\u043D\u0447\u0435\u043D\u0430: ${w.a}:${w.b}`);
    if (e && e.war) this.warEnd(e);
    else this.all({ t: "sys", s: `\u0412\u043E\u0439\u043D\u0430 \u043E\u043A\u043E\u043D\u0447\u0435\u043D\u0430. \xAB${k.n}\xBB ${w.a}:${w.b} \xAB${w.n}\xBB` });
    this.clanUpd(k);
  },
  m_clans(p) {
    this.send(p, { t: "clans", L: Object.values(this.db.meta.clans).map((k) => ({ id: k.id, n: k.n, tag: k.tag, col: k.col, em: k.em, lvl: k.lvl, m: k.m.length, mx: CLAN_MAX(k.lvl), motd: k.motd, open: k.open ? 1 : 0, h: this.nameOf((k.m.find((x) => x.r === "head") || k.m[0]).id), on: k.m.filter((x) => this.byChar.has(x.id)).length })) });
  },
  m_clan(p) {
    this.clanSend(p);
  },
  // ---------- торги игроков ----------
  m_lots(p, m) {
    const q = String(m.q || "").toLowerCase();
    let L2 = Object.values(this.db.meta.lots).filter((l) => {
      const it = ITEMS4[l.it.i];
      return it && (!q || it.n.toLowerCase().includes(q)) && (!m.f || (m.f === "mine" ? l.s === p.c.id : m.f === "mat" ? !it.slot : it.slot === m.f));
    }).sort((a2, b) => a2.c - b.c).slice(0, 80);
    this.send(p, { t: "lots", L: L2.map((l) => ({ id: l.id, it: l.it, c: l.c, s: this.nameOf(l.s), me: l.s === p.c.id ? 1 : 0, end: l.end })) });
  },
  m_lot(p, m) {
    const c = p.c, i = c.inv.findIndex((e2) => m.k ? e2.k === m.k : e2.i === m.i), price = Math.round(+m.c);
    if (i < 0 || !(price > 0) || price > 1e8) return;
    if (Object.values(this.db.meta.lots).filter((l) => l.s === c.id).length >= 12) return this.err(p, "\u041D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 12 \u043B\u043E\u0442\u043E\u0432");
    const e = c.inv[i], it = ITEMS4[e.i];
    let x;
    if (it.slot) {
      x = e;
      c.inv.splice(i, 1);
    } else {
      const n = Math.max(1, Math.min(m.n | 0 || 1, e.n));
      e.n -= n;
      if (e.n <= 0) c.inv.splice(i, 1);
      x = { i: e.i, n };
    }
    const id = this.db.meta.nextLot++;
    this.db.meta.lots[id] = { id, s: c.id, it: x, c: price, end: Date.now() + 3 * 864e5 };
    this.db.touchM();
    this.self(p, "inv");
    this.quest(p, "do", "lot", 1);
    c.style.trade++;
    this.send(p, { t: "sys", s: "\u041B\u043E\u0442 \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u0435\u043D: " + it.n });
    this.m_lots(p, { f: "mine" });
  },
  m_lotbuy(p, m) {
    const l = this.db.meta.lots[m.id], c = p.c;
    if (!l) return this.err(p, "\u041B\u043E\u0442 \u0443\u0436\u0435 \u043A\u0443\u043F\u0438\u043B\u0438");
    if (l.s === c.id) {
      delete this.db.meta.lots[m.id];
      this.db.touchM();
      this.mailTo(c.id, "\u0422\u043E\u0440\u0433\u0438", "\u041B\u043E\u0442 \u0441\u043D\u044F\u0442", 0, l.it);
      return this.m_lots(p, m);
    }
    if (c.coins < l.c) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
    c.coins -= l.c;
    delete this.db.meta.lots[m.id];
    this.db.touchM();
    this.mailTo(c.id, "\u0422\u043E\u0440\u0433\u0438", "\u041F\u043E\u043A\u0443\u043F\u043A\u0430", 0, l.it);
    const g = Math.floor(l.c * 0.95);
    this.mailTo(l.s, "\u0422\u043E\u0440\u0433\u0438", `${c.n} \u043F\u043E\u043A\u0443\u043F\u0430\u0435\u0442: ${ITEMS4[l.it.i].n}`, g);
    const s2 = this.db.char(l.s);
    if (s2) {
      s2.style.trade += 2;
      this.db.touch(s2);
    }
    c.style.trade++;
    this.self(p, "coins");
    this.m_lots(p, m);
  },
  // ---------- почта и подарки ----------
  mailTo(id, from, s2, g = 0, it = null) {
    const c = this.db.char(id);
    if (!c) return;
    c.mail.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), from, s: s2, g, it, t: Date.now() });
    if (c.mail.length > 60) c.mail.shift();
    this.db.touch(c);
    const p = this.byChar.get(id);
    if (p) this.send(p, { t: "mail", L: c.mail, nw: 1 });
  },
  m_mget(p, m) {
    const c = p.c, take = c.mail.filter((x) => m.id === "all" || x.id === m.id);
    for (const x of take) {
      if (x.it && ITEMS4[x.it.i].slot && c.inv.length >= 90) {
        this.err(p, "\u0421\u0443\u043C\u043A\u0430 \u043F\u043E\u043B\u043D\u0430");
        break;
      }
      if (x.g) c.coins += x.g;
      if (x.it) {
        if (ITEMS4[x.it.i].slot) {
          x.it.k = x.it.k || Math.random().toString(36).slice(2, 10);
          x.it.n = 1;
          c.inv.push(x.it);
        } else this.give(p, x.it.i, x.it.n || 1, 1);
      }
      c.mail = c.mail.filter((q) => q !== x);
    }
    this.send(p, { t: "mail", L: c.mail });
    this.self(p, "coins", "inv");
    this.achv(p);
  },
  m_gift(p, m) {
    const c = p.c, q = this.db.char(m.to) || this.find(m.to);
    if (!q || q.id === c.id) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    if (q.bl.includes(c.id)) return this.err(p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u043E\u0441\u044B\u043B\u043A\u0438");
    const g = Math.max(0, m.g | 0);
    let it = null;
    if (g > c.coins) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
    if (m.k || m.i) {
      const i = c.inv.findIndex((e2) => m.k ? e2.k === m.k : e2.i === m.i);
      if (i < 0) return;
      const e = c.inv[i];
      if (ITEMS4[e.i].slot) {
        it = e;
        c.inv.splice(i, 1);
      } else {
        const n = Math.max(1, Math.min(m.n | 0 || 1, e.n));
        e.n -= n;
        if (e.n <= 0) c.inv.splice(i, 1);
        it = { i: e.i, n };
      }
    }
    if (!g && !it) return;
    c.coins -= g;
    this.mailTo(q.id, c.n, clean(m.s, 100) || "\u041F\u043E\u0441\u044B\u043B\u043A\u0430", g, it);
    this.self(p, "coins", "inv");
    this.send(p, { t: "sys", s: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: " + q.n });
  },
  // ---------- управление ----------
  command(p, s2) {
    const [k, ...a2] = s2.split(" "), M3 = this.db.meta;
    if (k === "admin") {
      if (a2[0] === M3.admin) {
        this.acc(p).admin = 1;
        p.admin = 1;
        this.db.touchA();
        this.send(p, { t: "adm", v: 1 });
        return this.send(p, { t: "sys", s: "\u0412\u044B \u2014 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u041A\u043E\u043C\u0430\u043D\u0434\u044B: /help" });
      }
      return this.err(p, "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434");
    }
    if (!p.admin) return this.err(p, "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430");
    const q = (n) => {
      const c = this.find(n);
      return c && this.byChar.get(c.id);
    }, say = (t) => this.send(p, { t: "sys", s: t }), T = q(a2[0]);
    if (k === "help") return say("/kick \u043D\u0438\u043A \xB7 /ban \u043D\u0438\u043A \xB7 /unban \u043D\u0438\u043A \xB7 /mute \u043D\u0438\u043A \u043C\u0438\u043D\u0443\u0442\u044B \xB7 /say \u0442\u0435\u043A\u0441\u0442 \xB7 /lvl \u0447\u0438\u0441\u043B\u043E [\u043D\u0438\u043A] \xB7 /coins \u0447\u0438\u0441\u043B\u043E [\u043D\u0438\u043A] \xB7 /give \u0432\u0435\u0449\u044C \u0447\u0438\u0441\u043B\u043E [\u043D\u0438\u043A] \xB7 /class id \xB7 /tp \u043D\u0438\u043A \xB7 /call \u043D\u0438\u043A \xB7 /event xp|loot|moon \xB7 /boss \xB7 /rift [\u043D\u043E\u043C\u0435\u0440] \xB7 /seal \u043F\u0435\u0447\u0430\u0442\u044C \u0440\u0430\u043D\u0433 \xB7 /shkala \xB7 /spawn \u043C\u043E\u043D\u0441\u0442\u0440 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \xB7 /at x z \xB7 /clear \xB7 /heal \xB7 /guests on|off \xB7 /name \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \xB7 /who");
    if (k === "kick" && T) {
      this.send(T, { t: "kick", s: "\u0412\u0430\u0441 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u043B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440" });
      T.ws.close(4002, "kick");
      return say("\u0413\u043E\u0442\u043E\u0432\u043E");
    }
    if (k === "ban") {
      const c = this.find(a2[0]);
      if (!c) return say("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E");
      this.db.acc[c.login].ban = 1;
      this.db.touchA();
      if (T) T.ws.close(4003, "ban");
      return say("\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D: " + c.n);
    }
    if (k === "unban") {
      const c = this.find(a2[0]);
      if (c) {
        delete this.db.acc[c.login].ban;
        this.db.touchA();
        say("\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D");
      }
      return;
    }
    if (k === "mute") {
      const c = this.find(a2[0]);
      if (c) {
        c.mute = Date.now() + (+a2[1] || 10) * 6e4;
        this.db.touch(c);
        say("\u0413\u043E\u0442\u043E\u0432\u043E");
      }
      return;
    }
    if (k === "guests") {
      if (a2[0]) {
        M3.guests = this.o.guests = a2[0] === "on" ? 1 : 0;
        this.db.touchM();
      }
      return say(this.o.guests ? "\u041C\u0438\u0440 \u043E\u0442\u043A\u0440\u044B\u0442 \u0438 \u0434\u043B\u044F \u0442\u0435\u0445, \u043A\u0442\u043E \u043D\u0435 \u043F\u0440\u043E\u0448\u0451\u043B \u0438\u0441\u0442\u043E\u0440\u0438\u044E. \u0417\u0430\u043A\u0440\u044B\u0442\u044C: /guests off" : "\u0412\u0445\u043E\u0434\u044F\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0448\u0435\u0434\u0448\u0438\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u044E. \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u0441\u0435\u043C: /guests on");
    }
    if (k === "say") return this.all({ t: "sys", s: a2.join(" "), big: 1 });
    if (k === "calm") {
      for (const m of p.zone.mobs.values()) m.ef.halt = { t: 600, by: p };
      return;
    }
    if (k === "adapt") {
      for (const id of ADL) if (!a2[0] || id.startsWith(a2[0])) this.learnAd(p, id, 1);
      this.self(p, "kn", "cp");
      return say("\u0413\u043E\u0442\u043E\u0432\u043E");
    }
    if (k === "lvl") {
      const w = q(a2[1]) || p, l = Math.max(1, Math.min(CAP, a2[0] | 0));
      const d = l - w.c.lvl;
      w.c.lvl = l;
      w.c.xp = 0;
      if (d > 0) {
        w.c.pts += d * 8;
        w.c.sp += d;
      }
      this.recalc(w);
      w.hp = w.cs.hp;
      w.dirtyV = 1;
      this.self(w, "lvl", "xp", "pts", "sp", "offer");
      return say("\u0413\u043E\u0442\u043E\u0432\u043E");
    }
    if (k === "coins") {
      const w = q(a2[1]) || p;
      w.c.coins = Math.max(0, w.c.coins + (a2[0] | 0));
      this.self(w, "coins");
      return;
    }
    if (k === "give" && ITEMS4[a2[0]]) {
      this.give(q(a2[2]) || p, a2[0], Math.max(1, a2[1] | 0));
      return;
    }
    if (k === "class") {
      if (CLASSES[a2[0]] || a2[0] === "-") {
        p.c.cls = a2[0] === "-" ? null : a2[0];
        p.c.tr = {};
        p.c.offer = null;
        this.recalc(p);
        this.self(p, "cls", "tr", "offer");
      }
      return say(Object.keys(CLASSES).join(" "));
    }
    if (k === "rift") {
      if (this.rift) this.riftEnd(false);
      this.riftOpen(a2[0] === void 0 ? void 0 : a2[0] | 0);
      return;
    }
    if (k === "seal") {
      const c = p.c;
      c.seals = c.seals || [];
      if (a2[0] && !c.seals.includes(a2[0])) c.seals.push(a2[0]);
      c.seal = a2[0] ? { id: a2[0], r: Math.min(5, a2[1] | 0), x: 0 } : null;
      this.recalc(p);
      p.ver++;
      this.self(p, "seals", "seal");
      return;
    }
    if (k === "shkala") {
      this.rsAdd(p, 999);
      return;
    }
    if (k === "tp" && T) return this.toZone(p, T.zone, [T.x, T.z]);
    if (k === "call" && T) return this.toZone(T, p.zone, [p.x, p.z]);
    if (k === "event") return this.event(a2[0]);
    if (k === "boss") return this.worldBoss(a2[0] ? a2[0] | 0 : void 0);
    if (k === "heal") {
      p.hp = p.cs.hp;
      p.mp = p.cs.mp;
      for (const c in p.cdT) p.cdT[c].t = 0;
      this.send(p, { t: "cdreset" });
      p.dirtyV = 1;
      return;
    }
    if (k === "at") {
      p.x = +a2[0] || 0;
      p.z = +a2[1] || 0;
      p.y = 0;
      p.jump = this.now;
      return this.send(p, { t: "pos", x: p.x, z: p.z });
    }
    if (k === "hurt") {
      for (const m of [...p.zone.mobs.values()]) if (Math.hypot(m.x - p.x, m.z - p.z) < 30) p.zone.hurt(m, p, Math.max(1, Math.round(m.hpMax * (+a2[0] || 0.1))), {});
      return;
    }
    if (k === "clear") {
      for (const m of [...p.zone.mobs.values()]) if (p.zone.type === "inst" || Math.hypot(m.x - p.x, m.z - p.z) < 30) p.zone.hurt(m, p, 1e9, {});
      return;
    }
    if (k === "spawn") {
      if (!MOBS[a2[0]]) return say(Object.keys(MOBS).join(" "));
      if (p.zone.safe) return say("\u041D\u0435 \u0437\u0434\u0435\u0441\u044C");
      const m = p.zone.spawn(a2[0], Math.max(1, a2[1] | 0 || p.c.lvl), p.x + 3, p.z, { r: 2 });
      m.wr = 30;
      return;
    }
    if (k === "name") {
      this.o.name = M3.name = a2.join(" ").slice(0, 30) || "\u0410\u0440\u043A\u0430\u043D\u0443\u043C";
      this.db.touchM();
      return say("\u0421\u0435\u0440\u0432\u0435\u0440: " + M3.name);
    }
    if (k === "who") return say([...this.byChar.values()].map((w) => w.c.n + " " + w.c.lvl).join(", "));
    say("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430");
  }
};

// server/paths.js
var ctl = (e) => e.slow || e.stun || e.root || e.weak || e.mute;
var dot = (e) => e.bleed || e.burn || e.poison || e.weak;
var AOE = { aoe: 1, leap: 1, cone: 1, beam: 1 };
var paths_default = {
  // ---------- шкала ----------
  rsMax: (p) => 100 + (p.cs.b.rsmax || 0),
  rg(p, k, n = 1) {
    const P = p.path, g = P && P.res.g[k];
    if (!g || p.dead) return;
    if (k === "hit" || k === "crit" || k === "back" || k === "far") {
      const T = p.rgt || (p.rgt = {});
      if (this.now - (T[k] || 0) < 0.14) return;
      T[k] = this.now;
    }
    this.rsAdd(p, g * n * (g > 0 ? 1 + (p.cs.b.rsg || 0) : 1));
  },
  rsAdd(p, v) {
    const m = this.rsMax(p), o = p.rs || 0;
    p.rs = clamp(o + v, 0, m);
    if (p.rs !== o) p.dirtyR = 1;
  },
  rk(p) {
    return p.path ? (p.rs || 0) / this.rsMax(p) : 0;
  },
  rb(p, k) {
    const v = p.path && p.path.res.b[k];
    return v ? v * Math.min(1, (p.rs || 0) / 100) : 0;
  },
  rsTick(p, dt) {
    const P = p.path, now = this.now, b = p.cs.b;
    if (p.dead) return;
    const ic = now - (p.combat || -99) < 6;
    if (!ic) p.cb0 = 0;
    else if (!p.cb0) p.cb0 = now;
    if (P) {
      if (P.res.g.sec) this.rsAdd(p, P.res.g.sec * dt * (1 + (b.rsg || 0)));
      if (P.res.g.run && p.sp > 3) this.rg(p, "run", dt);
      if (!ic && P.res.dec && !P.res.g.sec) this.rsAdd(p, -P.res.dec * dt);
    }
    const full = P && p.rs >= this.rsMax(p) - 0.5;
    if (full && b.peakheal) for (const q of this.pals(p, 14)) this.heal(q, p, q.cs.hp * b.peakheal * dt, 1);
    let r = 0;
    if (ic && b.fregen) r += b.fregen;
    if (b.instregen && p.zone.type === "inst") r += b.instregen;
    if (b.runregen && p.sp > 3) r += b.runregen;
    if (r) this.heal(p, p, p.cs.hp * r * dt, 1);
    let a2 = 0, h = 0;
    if (p.party) {
      for (const q of p.party.L) if (q !== p && q.zone === p.zone && !q.dead && d2(p, q) < 18) {
        a2 = Math.max(a2, q.cs.b.aura || 0);
        h = Math.max(h, q.cs.b.ahp || 0);
      }
    }
    p.aura = a2;
    if (h !== (p.ahp || 0)) {
      p.ahp = h;
      this.recalc(p);
      p.dirtyV = 1;
    }
    if (p.sp > 0.3) p.stT = now;
    if (p.shr) p.shr = 0;
    if (p.undy && p.undy < now) p.undy = 0;
  },
  pals(p, r) {
    return p.party ? p.party.L.filter((q) => q.zone === p.zone && !q.dead && d2(q, p) < r) : [p];
  },
  cut(p, s2, k) {
    if (!(s2 > 0)) return;
    for (const q in p.cdT) if (q !== k) p.cdT[q].t -= s2;
    this.send(p, { t: "cdcut", d: +s2.toFixed(2), s: k });
  },
  still: (S3, p) => S3.now - (p.stT ?? 0) > 0.7,
  // ---------- сколько прибавить к удару ----------
  dmgK(p, m, o = {}) {
    const b = p.cs.b, now = this.now, sk = o.sk;
    let k = this.rb(p, p.cs.W.mag ? "mag" : "dmg") + (p.cs.W.mag ? this.rb(p, "dmg") : 0) + (p.aura || 0);
    const hk = p.hp / p.cs.hp;
    if (b.solo && (!p.party || p.party.L.length < 2)) k += b.solo;
    if (b.lowdmg && hk < 0.34) k += b.lowdmg;
    if (b.rspeak && p.path && p.rs >= this.rsMax(p) - 0.5) k += b.rspeak;
    if (b.rsdmg && sk && (sk.rc || sk.ra)) k += b.rsdmg;
    if (b.hurtdmg && now - (p.hurtT || -9) < 3) k += b.hurtdmg;
    if (b.rolldmg && now - (p.rollT || -9) < 2.2) k += b.rolldmg;
    if (b.golddmg) k += b.golddmg * Math.min(1, p.c.coins / 2e4);
    if (b.still && this.still(this, p)) k += b.still;
    if (b.armdmg) k += b.armdmg * Math.min(1, p.cs.armor / 160);
    if (b.bloodk && sk && sk.cost) k += b.bloodk;
    if (b.variety && sk) k += b.variety * Math.min(5, p.vary || 0);
    if (b.spddmg) k += Math.min(0.45, (p.cs.spd - 1) * b.spddmg * 1.4);
    if (b.dayn && b.nightb && !this.isNight()) k += b.nightb * b.dayn;
    if (b.ramp && p.cb0) k += b.ramp * Math.min(10, now - p.cb0);
    if (b.chd && o.ch) k += b.chd;
    if (b.fin && o.fin) k += b.fin;
    if (b.friendk || b.avenge) {
      let n = 0, dd = 0;
      if (p.party) {
        for (const q of p.party.L) if (q !== p && q.zone === p.zone) {
          if (q.dead) dd = 1;
          else if (d2(p, q) < 20) n++;
        }
      }
      k += (b.friendk || 0) * n + (dd ? b.avenge || 0 : 0);
    }
    if (b.duelk || b.crowd) {
      let n = 0;
      for (const q of p.zone.mobs.values()) if (q.hp > 0 && q.thr.has(p) && d2(q, p) < 11) n++;
      if (n === 1 && b.duelk) k += b.duelk;
      if (b.crowd) k += b.crowd * Math.min(8, n);
    }
    if (b.far && m && d2(p, m) > 8) k += b.far;
    if (m && m.K) {
      const e = m.ef;
      if (b.first && m.hp >= m.hpMax * 0.999) k += b.first;
      if (b.dotted && dot(e)) k += b.dotted;
      if (b.ctled && ctl(e)) k += b.ctled;
      if (b.exec && m.hp < m.hpMax * 0.34) k += b.exec;
      if (b.bossd && m.K.boss) k += b.bossd;
      if (b.focus && m.foc && p.party) {
        for (const q of p.party.L) if (q !== p && this.now - (m.foc.get(q.id) || -99) < 4) {
          k += b.focus;
          break;
        }
      }
      if (b.markpen && e.mark) k += b.markpen * 0.6;
      if (m.shr) k += m.shr.v * 0.7;
    }
    return k;
  },
  // после удара: повторы, раны, осколки
  after(p, m, v, o) {
    if (o.echo2 || !m.K) return;
    const b = p.cs.b, Z2 = p.zone, sk = o.sk, now = this.now;
    if (o.cr) this.rg(p, "crit");
    this.rg(p, "hit");
    if (o.back) this.rg(p, "back");
    if (d2(p, m) > 8) this.rg(p, "far");
    if (p.f & F.air || now - (p.leapT || -9) < 1.1) {
      this.rg(p, "air");
      if (b.airheal && now - (p.ahT || -9) > 0.8) {
        p.ahT = now;
        this.heal(p, p, p.cs.hp * b.airheal);
      }
    }
    if (p.party) {
      m.foc = m.foc || /* @__PURE__ */ new Map();
      m.foc.set(p.id, now);
    }
    const again = (k, t = 0.16) => Z2.fx.push({ t: 0, fn: (f) => {
      if (f.t < t) return false;
      if (m.hp > 0) Z2.hurt(m, p, Math.max(1, Math.round(v * k)), { skill: sk, dot: "echo" });
      return true;
    } });
    if (b.echo && Math.random() < b.echo) again(1);
    if (o.third && b.third) again(1, 0.2);
    if (o.dbl) again(1, 0.22);
    if (b.aftershock && sk && AOE[sk.ty]) again(b.aftershock, 0.5);
    if (b.splash && !sk) {
      for (const q of Z2.mobs.values()) if (q !== m && q.hp > 0 && d2(q, m) < 3.2) Z2.hurt(q, p, Math.max(1, Math.round(v * b.splash)), { dot: "echo" });
    }
    if (m.hp <= 0) return;
    if (b.shred) {
      m.shr = m.shr || { v: 0, t: 0 };
      m.shr.v = Math.min(b.shred, m.shr.v + b.shred * 0.12);
      m.shr.t = now;
    }
    const st = {};
    if (b.hitdot && Math.random() < b.hitdot) st.bleed = 4;
    if (b.hitslow && Math.random() < b.hitslow) st.slow = 2;
    if (b.cbleed && o.cr) st.bleed = 4;
    if (Math.random() < (b.stunp || 0) + this.rb(p, "stun")) st.stun = 0.7;
    for (const _ in st) {
      void _;
      Z2.effect(m, p, st, 0.8);
      break;
    }
    if (b.bleedleech && m.ef.bleed) this.heal(p, p, v * b.bleedleech, 1);
    if (b.critcd && o.cr && now - (p.ccT || -9) > 0.35) {
      p.ccT = now;
      this.cut(p, b.critcd);
    }
  },
  onKill(p, m) {
    const b = p.cs.b;
    this.rg(p, "kill");
    if (b.killheal) this.heal(p, p, p.cs.hp * b.killheal);
    if (b.killrs) this.rsAdd(p, b.killrs);
    if (b.killcd) this.cut(p, b.killcd);
    if (b.killhide && !p.zone.safe && this.now - (p.khT || -99) > 6) {
      p.khT = this.now;
      p.ef.stealth = { end: this.now + b.killhide, first: 1 };
      p.ver++;
      this.send(p, { t: "hide", d: b.killhide });
    }
    if (b.boomkill && m.ef.burn) {
      const Z2 = p.zone;
      this.zcast(Z2, m, { t: "boom", x: +m.x.toFixed(1), z: +m.z.toFixed(1), r: 4.2, c: "#ff8a3a" });
      for (const q of [...Z2.mobs.values()]) if (q !== m && q.hp > 0 && d2(q, m) < 4.2 + q.K.rad) Z2.hurt(q, p, Math.round((p.cs.W.mag ? p.cs.mpow : p.cs.pow) * 1.3), { dot: "burn" });
    }
  },
  zcast(Z2, at, o) {
    Z2.castNear(at, 70, o);
  },
  // ---------- удар по герою ----------
  takeK(p, m, w) {
    const b = p.cs.b, now = this.now;
    if (p.evade && p.evade.t > now && Math.random() < p.evade.k || b.dodgep && Math.random() < Math.min(0.4, b.dodgep)) {
      this.send(p, { t: "ev", k: "miss" });
      this.castSeen(p, { t: "fxp", p: p.id, k: "miss" });
      return 0;
    }
    let k = 1 - Math.min(0.6, this.rb(p, "def") + (p.aura || 0));
    if (b.lowdef && p.hp < p.cs.hp * 0.5) k *= 1 - Math.min(0.5, b.lowdef);
    if (b.stand && this.still(this, p)) k *= 1 - Math.min(0.4, b.stand);
    if (b.atkdef && now - Math.max(p.atkT || 0, p.castT || 0) < 0.8) k *= 1 - b.atkdef;
    if (m && m.K && m.K.boss && b.bossr) k *= 1 - b.bossr;
    if (b.seen && m && m.K && w !== void 0) {
      const id = m.kind + "." + w, S3 = p.seenA || (p.seenA = {});
      if (S3[id]) k *= 1 - b.seen;
      S3[id] = 1;
    }
    return k;
  },
  onHurt(p, v, m) {
    const b = p.cs.b;
    p.hurtT = this.now;
    this.rg(p, "hurt", Math.min(3, 0.5 + v / p.cs.hp * 9));
    this.temper(p, "skin", v / p.cs.hp * 5);
    if (b.manash && p.mp > 1) {
      const s2 = Math.min(v * b.manash, p.mp * 1.5);
      p.mp -= s2 / 1.5;
      v -= s2;
    }
    return Math.max(1, Math.round(v));
  },
  // смертельный удар: последний шанс
  cheat(p) {
    const b = p.cs.b, now = this.now;
    if (p.undy > now) {
      p.hp = 1;
      return true;
    }
    if (b.laststand && now - (p.lsT || -999) > 90) {
      p.lsT = now;
      p.hp = Math.round(p.cs.hp * b.laststand);
      p.dirtyV = 1;
      p.inv = now + 1;
      this.send(p, { t: "ev", k: "last" });
      this.castSeen(p, { t: "fxp", p: p.id, k: "last" });
      return true;
    }
    return false;
  },
  onDodge(p) {
    const b = p.cs.b;
    p.rollT = this.now;
    this.rg(p, "dodge");
    if (b.rollrs) this.rsAdd(p, b.rollrs);
    if (b.rollfree) p.free1 = 1;
    this.temper(p, "eye", 1);
  },
  onBlock(p) {
    this.rg(p, "block");
    const b = p.cs.b;
    if (b.parrycd && this.now - (p.pcT || -9) > 1.5) {
      p.pcT = this.now;
      this.cut(p, b.parrycd);
    }
  },
  // ---------- дерево ----------
  m_tnode(p, m) {
    const c = p.c, b = m.b | 0, i = m.i | 0;
    if (!canNode(c, b, i)) return this.err(p, "\u041F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E: \u0432\u043B\u043E\u0436\u0438\u0442\u0435 \u043E\u0447\u043A\u0438 \u0432\u044B\u0448\u0435 \u043F\u043E \u0432\u0435\u0442\u043A\u0435");
    c.tr = c.tr || {};
    c.tr[b + ":" + i] = (c.tr[b + ":" + i] || 0) + 1;
    this.recalc(p);
    p.dirtyV = 1;
    this.self(p, "tr");
  },
  m_treset(p) {
    const c = p.c, n = treeUsed(c), cost = 100 + n * 60;
    if (!n) return;
    if (this.now - (p.combat || -99) < 6) return this.err(p, "\u041D\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F");
    if (c.coins < cost) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442: " + coins(cost));
    c.coins -= cost;
    c.tr = {};
    this.recalc(p);
    p.dirtyV = 1;
    this.self(p, "tr", "coins");
  },
  // сменить путь: дорого, но можно. Навыки и дерево старого класса возвращаются очками
  m_recls(p, m) {
    const c = p.c, cost = 4e3 + c.lvl * 250;
    if (!c.cls || !CLASSES[m.id] || m.id === c.cls || CLASSES[m.id].u && !(c.offer || []).includes(m.id)) return;
    if (this.now - (p.combat || -99) < 6) return this.err(p, "\u041D\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F");
    if (c.coins < cost) return this.err(p, "\u0421\u043C\u0435\u043D\u0430 \u043F\u0443\u0442\u0438 \u0441\u0442\u043E\u0438\u0442 " + coins(cost));
    c.coins -= cost;
    const L2 = PATHS[c.cls].sk;
    for (const id of L2) if (c.sk[id]) {
      c.sp += c.sk[id].r - 1;
      delete c.sk[id];
    }
    c.tr = {};
    c.cls = m.id;
    p.rs = 0;
    p.dirtyR = 1;
    this.recalc(p);
    p.dirtyV = 1;
    p.ver++;
    this.self(p, "cls", "tr", "sk", "sp", "coins");
  }
};

// server/systems.js
var { ITEMS: ITEMS5, MOBS: MOBS4 } = data_exports;
var systems_default = {
  // ---------- мастерство и закалка ----------
  mastery(p, n) {
    const c = p.c, w = p.cs.w, M3 = c.ms = c.ms || {}, q = M3[w] = M3[w] || { l: 0, x: 0 };
    if (q.l >= MSMAX) return;
    q.x += n * (1 + (p.cs.b.mastk || 0));
    let up = 0;
    while (q.l < MSMAX && q.x >= msNeed(q.l)) {
      q.x -= msNeed(q.l);
      q.l++;
      up = 1;
    }
    if (up) {
      this.recalc(p);
      this.send(p, { t: "grow", k: "ms", id: w, l: q.l });
      this.self(p, "ms");
      if (q.l === MSMAX) this.first(p, "ms:" + w);
    } else p.dMs = 1;
  },
  temper(p, k, n) {
    const c = p.c, T = c.tp = c.tp || {}, q = T[k] = T[k] || { l: 0, x: 0 };
    if (q.l >= TPMAX) return;
    q.x += n;
    if (q.x >= tpNeed(q.l)) {
      q.x = 0;
      q.l++;
      this.recalc(p);
      p.dirtyV = 1;
      this.send(p, { t: "grow", k: "tp", id: k, l: q.l });
      this.self(p, "tp");
    } else p.dTp = 1;
  },
  // ---------- печати ----------
  sealStat: (p) => Object.assign({}, p.c.style, { kinds: Object.keys(p.c.style.kinds).length, floor: p.c.cnt.floor || 0, stand: p.stand || 0, fist: p.c.style.w.fist || 0, firsts: p.c.cnt.firsts || 0 }),
  sealTick(p) {
    if (!p.safe && !p.zone.safe && p.sp < 0.2 && p.zone.type === "wild" && !p.dead) p.stand = (p.stand || 0) + 1;
    else p.stand = 0;
    if (p.c.lvl < 10 || (p.slT || 0) > this.now) return;
    p.slT = this.now + 6;
    const s2 = this.sealStat(p), c = p.c;
    c.seals = c.seals || [];
    for (const id in SEALS) if (!c.seals.includes(id) && SEALS[id].f(s2)) {
      c.seals.push(id);
      this.send(p, { t: "seal", id });
      if (!c.seal) c.seal = { id, r: 0, x: 0 };
      this.recalc(p);
      p.ver++;
      this.self(p, "seals", "seal");
      this.first(p, "seal:" + id);
      break;
    }
  },
  sealGain(p, n) {
    const s2 = p.c.seal;
    if (!s2 || s2.r >= 5) return;
    s2.x += n;
    if (s2.x >= sealNeed(s2.r)) {
      s2.x = 0;
      s2.r++;
      this.recalc(p);
      p.ver++;
      this.send(p, { t: "grow", k: "seal", id: s2.id, l: s2.r });
      if (s2.r >= 3) this.all({ t: "sys", s: `\u041A\u0442\u043E-\u0442\u043E \u043D\u043E\u0441\u0438\u0442 ${SEALS[s2.id].n.toLowerCase().replace("\u043F\u0435\u0447\u0430\u0442\u044C", "\u043F\u0435\u0447\u0430\u0442\u044C")} \u0440\u0430\u043D\u0433\u0430 ${SRANK[s2.r]}. \u0418\u0449\u0438\u0442\u0435.` });
      this.self(p, "seal");
    } else p.dSl = 1;
  },
  m_seal(p, m) {
    const c = p.c;
    if (!m.id) {
      if (!c.seal) return;
      c.sealR = Object.assign(c.sealR || {}, { [c.seal.id]: [c.seal.r, c.seal.x] });
      c.seal = null;
    } else {
      if (!(c.seals || []).includes(m.id) || c.seal && c.seal.id === m.id) return;
      if (this.now - (p.combat || -99) < 6) return this.err(p, "\u041D\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F");
      if (c.seal) c.sealR = Object.assign(c.sealR || {}, { [c.seal.id]: [c.seal.r, c.seal.x] });
      const o = (c.sealR || {})[m.id] || [0, 0];
      c.seal = { id: m.id, r: o[0], x: o[1] };
    }
    this.recalc(p);
    p.dirtyV = 1;
    p.ver++;
    this.self(p, "seal");
  },
  // ---------- летопись ----------
  first(p, k, name) {
    const F3 = this.db.meta.first = this.db.meta.first || {};
    if (F3[k]) return false;
    const c = p.c, h = !!c.prefs.anon;
    F3[k] = { id: c.id, n: name || (h ? "\u0411\u0435\u0437\u044B\u043C\u044F\u043D\u043D\u044B\u0439" : c.n), t: Date.now() };
    this.db.touchM();
    c.cnt.firsts = (c.cnt.firsts || 0) + 1;
    const g = 150 + c.lvl * 25;
    c.coins += g;
    this.self(p, "coins", "cnt");
    this.all({ t: "first", k, n: F3[k].n, g });
    return true;
  },
  m_first(p) {
    const F3 = this.db.meta.first || {};
    this.send(p, { t: "firsts", L: Object.entries(F3).sort((a2, b) => b[1].t - a2[1].t).slice(0, 200).map(([k, v]) => [k, v.n, v.t, v.id === p.c.id ? 1 : 0]) });
  },
  // ---------- покровители ----------
  m_patron(p, m) {
    const c = p.c, P = PATRONS[m.id];
    if (!P || c.lvl < 8) return this.err(p, "\u0410\u043B\u0442\u0430\u0440\u044C \u043C\u043E\u043B\u0447\u0438\u0442: \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u0435 \u0441 \u0432\u043E\u0441\u044C\u043C\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F");
    if (c.pat && c.pat.id === m.id) return;
    const old = c.patV || (c.patV = {});
    if (c.pat) old[c.pat.id] = Math.floor(c.pat.v / 2);
    c.pat = { id: m.id, v: old[m.id] || 0 };
    this.recalc(p);
    p.dirtyV = 1;
    this.self(p, "pat");
  },
  m_offer(p, m) {
    const c = p.c, i = String(m.i), n = clamp(m.n | 0, 1, 99);
    if (!c.pat || !ITEMS5[i]) return;
    const v = offerVal(c.pat.id, i);
    if (!v) return this.err(p, "\u0422\u0430\u043A\u043E\u0435 \u0430\u043B\u0442\u0430\u0440\u044C \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442");
    if (m.k) {
      const k = c.inv.findIndex((e) => e.k === m.k);
      if (k < 0) return;
      c.inv.splice(k, 1);
      this.favour(p, v);
    } else {
      if (this.cnt(p, i) < n || ITEMS5[i].slot) return;
      this.take(p, i, n);
      this.favour(p, v * n);
    }
    this.self(p, "inv", "pat");
  },
  favour(p, v) {
    const c = p.c;
    if (!c.pat) return;
    const r = favRank(c.pat.v);
    c.pat.v += Math.round(v);
    const q = favRank(c.pat.v);
    if (q > r) {
      this.recalc(p);
      p.dirtyV = 1;
      this.send(p, { t: "grow", k: "pat", id: c.pat.id, l: q });
      this.self(p, "pat");
      if (q === 5) this.first(p, "fav:" + c.pat.id);
    } else p.dPt = 1;
  },
  m_call(p) {
    const c = p.c, now = Date.now();
    if (!c.pat || p.dead) return;
    const r = favRank(c.pat.v);
    if (r < 2) return this.err(p, "\u0412\u0430\u0441 \u0435\u0449\u0451 \u043D\u0435 \u0441\u043B\u044B\u0448\u0430\u0442: \u043D\u0443\u0436\u0435\u043D \u0447\u0438\u043D \xAB\u0417\u043D\u0430\u043A\u043E\u043C\u044B\u0439\xBB");
    if (p.zone.safe) return this.err(p, "\u0417\u0434\u0435\u0441\u044C \u0438 \u0442\u0430\u043A \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E");
    if (c.callT > now) return this.err(p, "\u041F\u043E\u043A\u0440\u043E\u0432\u0438\u0442\u0435\u043B\u044C \u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442 \u0435\u0449\u0451 " + Math.ceil((c.callT - now) / 6e4) + " \u043C\u0438\u043D");
    c.callT = now + (30 - r * 2) * 6e4;
    const L2 = this.pals(p, 25), id = c.pat.id;
    if (id === "afo") {
      for (const q of L2) {
        q.hp = q.cs.hp;
        q.dirtyV = 1;
      }
      for (const q of p.zone.players) if (q.dead && d2(q, p) < 25 && (q === p || p.party && q.party === p.party)) this.revive(q, 0.7);
    } else if (id === "char") {
      this.buff(p, { dmg: 0.4 }, 15, "call_char");
      p.undy = this.now + 15;
    } else if (id === "forge") for (const q of L2) {
      q.sh = q.cs.hp * 0.5;
      q.shT = this.now + 20;
      q.dirtyV = 1;
    }
    else {
      p.cdT = {};
      this.send(p, { t: "cdreset" });
      this.buff(p, { spd: 0.3 }, 20, "call_road");
    }
    this.castSeen(p, { t: "fxp", p: p.id, k: "call", s: id });
    this.self(p, "callT");
  },
  // ---------- кухня ----------
  m_dish(p, m) {
    const L2 = Array.isArray(m.L) ? m.L.slice(0, 3).map(String) : [], c = p.c;
    if (L2.length !== 3 || !L2.every(cookable)) return this.err(p, "\u041D\u0443\u0436\u043D\u044B \u0442\u0440\u0438 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0445");
    const need = {};
    for (const i of L2) need[i] = (need[i] || 0) + 1;
    for (const i in need) if (this.cnt(p, i) < need[i]) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442: " + ITEMS5[i].n);
    for (const i in need) this.take(p, i, need[i]);
    const d = dishOf(L2) || "d_slop";
    c.dish = c.dish || [];
    const nw = d !== "d_slop" && !c.dish.includes(d);
    if (nw) c.dish.push(d);
    this.give(p, d, d === "d_slop" ? 1 : 2);
    this.quest(p, "do", "craft", 1);
    this.duty(p, "craft", 1);
    this.send(p, { t: "dish", id: d, nw: nw ? 1 : 0 });
    this.self(p, "dish", "inv");
    if (nw) {
      this.gain(p, xpNeed(c.lvl) * 0.04, 0);
      this.first(p, "dish:" + d);
    }
  },
  // ---------- вольный путь ----------
  m_free(p, m) {
    const c = p.c;
    if (c.lvl < FREE_LV) return this.err(p, "\u0412\u043E\u043B\u044C\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442 \u0441 " + FREE_LV + " \u0443\u0440\u043E\u0432\u043D\u044F");
    if (!p.zone.safe) return this.err(p, "\u0420\u0435\u0448\u0430\u0442\u044C \u0442\u0430\u043A\u043E\u0435 \u043B\u0443\u0447\u0448\u0435 \u043D\u0430 \u0440\u044B\u043D\u043A\u0435");
    if (this.now - (p.frT || -99) < 60) return this.err(p, "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u0440\u0430\u0437 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443");
    p.frT = this.now;
    c.free = m.on ? 1 : 0;
    this.recalc(p);
    p.ver++;
    this.self(p, "free");
  },
  freeKill(a2, b) {
    const n = Math.min(400, Math.round(b.c.coins * 0.04));
    b.c.coins -= n;
    a2.c.coins += n;
    this.self(a2, "coins");
    this.self(b, "coins");
    this.send(a2, { t: "loot", c: n });
    const s2 = b.c.seal;
    if (s2 && (s2.r > 0 || s2.x > 20)) {
      const v = Math.round(sealNeed(s2.r) * 0.25);
      s2.x -= v;
      if (s2.x < 0) {
        if (s2.r) {
          s2.r--;
          s2.x = Math.round(sealNeed(s2.r) * 0.6);
          this.recalc(b);
          b.ver++;
        } else s2.x = 0;
      }
      this.self(b, "seal");
      this.sealGain(a2, v);
    }
    this.sealGain(a2, 25);
  },
  // ---------- разломы ----------
  riftTick(dt) {
    this.rfT = (this.rfT ?? 600) - dt;
    const R = this.rift;
    if (!R) {
      if (this.taint && this.now > this.taint.end) {
        this.taint = null;
        this.all({ t: "taint", o: null });
      }
      if (this.rfT <= 0) {
        this.rfT = RIFT_CD;
        if (this.wild.players.size) this.riftOpen();
      }
      return;
    }
    const Z2 = this.wild, L2 = [...Z2.mobs.values()].filter((m) => m.rf === R.id && m.hp > 0);
    for (const p of Z2.players) if (!p.dead && Math.hypot(p.x - R.x, p.z - R.z) < 34) R.near.add(p);
    if (this.now > R.end) return this.riftEnd(false);
    if (!R.go) {
      for (const p of Z2.players) if (Math.hypot(p.x - R.x, p.z - R.z) < 24) {
        R.go = 1;
        R.wt = 1;
      }
      return;
    }
    if (!L2.length) {
      R.wt -= dt;
      if (R.wt <= 0) {
        if (R.w >= 4) return this.riftEnd(true);
        this.riftWave();
      }
    }
    if ((R.sT = (R.sT || 0) - dt) <= 0) {
      R.sT = 2;
      this.riftSend();
    }
  },
  riftSend(p) {
    const R = this.rift, o = { t: "rift", o: R ? { x: R.x, z: R.z, n: R.n, w: R.w, left: Math.round(R.end - this.now), k: [...this.wild.mobs.values()].filter((m) => m.rf === R.id && m.hp > 0).length, lv: R.lv } : null };
    if (p) this.send(p, o);
    else this.all(o);
  },
  riftOpen(i) {
    const [n, x, z, lv] = RIFTS[i ?? ri(0, RIFTS.length - 1)];
    this.rift = { id: this.nid(), n, x, z, lv, w: 0, end: this.now + RIFT_T, near: /* @__PURE__ */ new Set(), by: /* @__PURE__ */ new Map(), wt: 0 };
    this.all({ t: "sys", s: `\u0420\u0430\u0437\u043B\u043E\u043C! ${n}: \u0442\u0435\u043D\u0438 \u043B\u0435\u0437\u0443\u0442 \u043D\u0430\u0440\u0443\u0436\u0443. \u0417\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043E\u043D \u043D\u0435 \u0440\u0430\u0437\u0440\u043E\u0441\u0441\u044F.`, big: 1, at: [x, z] });
    this.riftSend();
  },
  riftWave() {
    const R = this.rift, Z2 = this.wild, N2 = Math.max(1, Math.min(8, R.near.size)), near2 = SPAWNS.filter((s2) => Math.abs((s2[1] + s2[2]) / 2 - R.lv) < 6 && !MOBS4[s2[0]].elite && !MOBS4[s2[0]].boss).map((s2) => s2[0]), K3 = near2.length ? near2 : ["swolf", "goblin"];
    R.w++;
    const o = { rf: R.id, shade: 1, noscale: 1, wr: 4 };
    if (R.w < 4) {
      const n = Math.round(RWAVE[R.w - 1] * (1 + (N2 - 1) * 0.35));
      for (let i = 0; i < n; i++) Z2.spawn(pick(K3), R.lv + ri(-1, 1), R.x, R.z, Object.assign({ r: 8, scale: 1 + (N2 - 1) * 0.12, dk: 1.05 }, o));
    } else {
      const k = pick(K3);
      const m = Z2.spawn(k, R.lv + 3, R.x, R.z, Object.assign({ r: 1.5, scale: 9 * (1 + (N2 - 1) * 0.6), dk: 1.5, elite: true, name: "\u0422\u0435\u043D\u044C: " + MOBS4[k].n, champ: 1 }, o));
      void m;
    }
    this.riftSend();
    for (const p of R.near) if (p.zone === Z2) this.send(p, { t: "rwave", w: R.w });
  },
  riftEnd(ok) {
    const R = this.rift, Z2 = this.wild;
    this.rift = null;
    for (const m of [...Z2.mobs.values()]) if (m.rf === R.id) {
      Z2.mobs.delete(m.id);
    }
    if (ok) {
      const L2 = [...R.near].filter((p) => p.zone === Z2 && (R.by.get(p.c.id) || 0) > 0);
      for (const p of L2) {
        this.gain(p, mobXP(R.lv) * 26, Math.round(mobCoin(R.lv) * 40));
        this.chest(p, Math.max(p.c.lvl - 2, R.lv), 3);
        this.sealGain(p, 60);
        this.favour(p, 25);
        p.c.cnt.rift = (p.c.cnt.rift || 0) + 1;
        this.clanPt(p, 40);
        this.achv(p);
      }
      if (L2[0]) this.first(L2.sort((a2, b) => (R.by.get(b.c.id) || 0) - (R.by.get(a2.c.id) || 0))[0], "rift:1");
      this.all({ t: "sys", s: `\u0420\u0430\u0437\u043B\u043E\u043C \u0437\u0430\u043A\u0440\u044B\u0442: ${R.n} \u0441\u043D\u043E\u0432\u0430 ${/ие|ле/.test(R.n) ? "\u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E" : "\u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B \u043E\u0442 \u0442\u0435\u043D\u0435\u0439"}`.replace("\u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B \u043E\u0442 \u0442\u0435\u043D\u0435\u0439", "\u0431\u0435\u0437 \u0442\u0435\u043D\u0435\u0439") + (L2.length ? ". \u041E\u0442\u043B\u0438\u0447\u0438\u043B\u0438\u0441\u044C: " + L2.slice(0, 4).map((p) => p.c.n).join(", ") : ""), big: 1 });
    } else {
      this.taint = { n: R.n, x: R.x, z: R.z, r: 62, end: this.now + 900 };
      this.all({ t: "sys", s: `\u0420\u0430\u0437\u043B\u043E\u043C \u0440\u0430\u0437\u0440\u043E\u0441\u0441\u044F. ${R.n}: \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u0447\u0430\u0441\u0430 \u0432\u0440\u0430\u0433\u0438 \u0442\u0430\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435, \u043D\u043E \u0438 \u043E\u043F\u044B\u0442\u0430 \u0441 \u043D\u0438\u0445 \u0431\u043E\u043B\u044C\u0448\u0435.`, big: 1 });
      this.all({ t: "taint", o: { n: R.n, x: R.x, z: R.z, r: 62, left: 900 } });
    }
    this.all({ t: "rift", o: null, ok: ok ? 1 : 0, x: R.x, z: R.z });
  },
  tainted(x, z) {
    const T = this.taint;
    return !!T && Math.hypot(x - T.x, z - T.z) < T.r;
  },
  // ---------- заставы ----------
  outs() {
    return this.db.meta.out = this.db.meta.out || {};
  },
  outInfo() {
    const O = this.outs();
    return OUTS.map(([n, x, z, k], i) => {
      const c = O[i] && this.db.meta.clans[O[i]];
      return { i, n, x, z, k, c: c ? [c.tag, c.col, c.em, c.id] : 0 };
    });
  },
  outTick(dt) {
    const Z2 = this.wild, O = this.outs();
    this.oc = this.oc || {};
    OUTS.forEach(([n, x, z], i) => {
      const S3 = /* @__PURE__ */ new Map();
      for (const p of Z2.players) if (!p.dead && p.c.clan && Math.hypot(p.x - x, p.z - z) < OUTR) {
        const L3 = S3.get(p.c.clan) || [];
        L3.push(p);
        S3.set(p.c.clan, L3);
      }
      const q = this.oc[i];
      if (S3.size !== 1) {
        if (q && S3.size > 1) return;
        if (q) {
          q.t -= dt * 2;
          if (q.t <= 0) delete this.oc[i];
        }
        return;
      }
      const [k, L2] = [...S3][0];
      if (O[i] === k) {
        delete this.oc[i];
        return;
      }
      if (!q || q.k !== k) {
        this.oc[i] = { k, t: 0 };
        if (O[i]) {
          const c = this.db.meta.clans[O[i]];
          if (c) this.clanAll(c, { t: "sys", s: "\u0417\u0430\u0441\u0442\u0430\u0432\u0443 \xAB" + n + "\xBB \u0437\u0430\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u044E\u0442!" });
        }
      }
      const w = this.oc[i];
      w.t += dt * (1 + Math.min(4, L2.length - 1) * 0.4);
      for (const p of L2) this.send(p, { t: "outp", i, v: +Math.min(1, w.t / OUTT).toFixed(2) });
      if (w.t >= OUTT) {
        O[i] = k;
        delete this.oc[i];
        this.db.touchM();
        const c = this.db.meta.clans[k];
        this.all({ t: "sys", s: `\u041A\u043B\u0430\u043D \xAB${c.n}\xBB \u0437\u0430\u043D\u044F\u043B \u0437\u0430\u0441\u0442\u0430\u0432\u0443 \xAB${n}\xBB` });
        this.all({ t: "outs", L: this.outInfo() });
        for (const p of this.byChar.values()) if (p.c.clan) this.recalc(p);
        for (const p of L2) {
          this.clanPt(p, 30);
          this.sealGain(p, 10);
        }
        this.first(L2[0], "out:" + n, "\xAB" + c.n + "\xBB");
      }
    });
    this.opT = (this.opT ?? 600) - dt;
    if (this.opT <= 0) {
      this.opT = 600;
      for (const i in O) {
        const c = this.db.meta.clans[O[i]];
        if (!c) {
          delete O[i];
          continue;
        }
        if (c.m.some((q) => this.byChar.has(q.id))) {
          c.bank = (c.bank || 0) + 60;
          this.clog(c, "\u0417\u0430\u0441\u0442\u0430\u0432\u0430 \xAB" + OUTS[i][0] + "\xBB \u043F\u0440\u0438\u043D\u0435\u0441\u043B\u0430 " + coins(60));
        }
      }
      this.db.touchM();
    }
  },
  outBonus(p) {
    const o = { xp: 0, coin: 0, luck: 0 };
    if (!p.c.clan) return o;
    const O = this.outs();
    for (const i in O) if (O[i] === p.c.clan) {
      const b = OUTB[OUTS[i][3]][1];
      for (const k in b) o[k] += b[k];
    }
    return o;
  },
  // ---------- раз в секунду ----------
  sysTick() {
    this.riftTick(1);
    this.outTick(1);
    for (const p of this.byChar.values()) if (p.zone) {
      this.sealTick(p);
      const L2 = [];
      if ((p.dsT = (p.dsT || 0) - 1) <= 0) {
        p.dsT = 4;
        if (p.dMs) L2.push("ms");
        if (p.dTp) L2.push("tp");
        if (p.dSl) L2.push("seal");
        if (p.dPt) L2.push("pat");
        p.dMs = p.dTp = p.dSl = p.dPt = 0;
        if (L2.length) this.self(p, ...L2);
      }
    }
  }
};

// server/server.js
var { ITEMS: ITEMS6, MOBS: MOBS5, WT: WT4, STATS: STATS2 } = data_exports;
var { SKILLS: SKILLS4, QUESTS: QUESTS2, INST: INST3, SHOPS: SHOPS2, CLASSES: CLASSES2, SUBS: SUBS2 } = data2_exports;
var NICK = /^[A-Za-zА-Яа-яЁё0-9_\-]{3,16}$/;
var NAME = /^[A-Za-zА-Яа-яЁё\- ]{1,20}$/;
var newStyle = () => ({ w: {}, kills: 0, solo: 0, duo: 0, party: 0, dodges: 0, dmgIn: 0, dmgOut: 0, low: 0, heal: 0, crit: 0, back: 0, deaths: 0, kinds: {}, quests: 0, inst: 0, pvpw: 0, trade: 0, night: 0, walk: 0, chat: 0, pots: 0, gather: 0 });
var Server = class {
  constructor(o = {}) {
    this.o = Object.assign({ port: PORT, dir: "./data", name: "\u0410\u0440\u043A\u0430\u043D\u0443\u043C", max: MAXP, log: console.log }, o);
    this.db = new DB(this.o.dir);
    const M3 = this.db.meta;
    if (!M3.admin) {
      M3.admin = import_crypto2.default.randomBytes(4).toString("hex");
      this.db.touchM();
    }
    if (!M3.id) {
      M3.id = import_crypto2.default.randomBytes(8).toString("hex");
      this.db.touchM();
    }
    if (this.o.name === "\u0410\u0440\u043A\u0430\u043D\u0443\u043C" && M3.name) this.o.name = M3.name;
    if (M3.guests !== void 0 && !this.o.lan) this.o.guests = M3.guests;
    this.now = Date.now() / 1e3;
    this.t0 = this.now;
    this._id = 1;
    this.P = /* @__PURE__ */ new Set();
    this.byChar = /* @__PURE__ */ new Map();
    this.zones = /* @__PURE__ */ new Map();
    this.parties = /* @__PURE__ */ new Map();
    this.invites = /* @__PURE__ */ new Map();
    this.boards = M3.boards;
    this.ip = /* @__PURE__ */ new Map();
    this.ev = null;
    this.evT = 420;
    this.wbT = 900;
    const Z2 = (id, w, q) => {
      const z = new Zone(this, id, w, q);
      this.zones.set(id, z);
      return z;
    };
    this.hub = Z2("n_market", "n_market", { type: "hub", safe: 1 });
    this.wild = Z2("arkanum", "arkanum", { type: "wild" });
    const spn = (L2) => L2.map((s2) => ({ kind: s2[0], k: MOBS5[s2[0]], a: s2[1], b: s2[2], x: s2[3], z: s2[4], r: s2[5], n: s2[6], slow: MOBS5[s2[0]].elite || s2[6] === 1, L: [] }));
    let nid = 1;
    const nds = (Z3, L2) => {
      for (const [it, x, z, r, n] of L2) for (let i = 0; i < n; i++) {
        let X, Q2, g = 0;
        do {
          const a2 = rnd(6.28), q = Math.sqrt(Math.random()) * r;
          X = x + Math.cos(a2) * q;
          Q2 = z + Math.sin(a2) * q;
        } while (!freeAt(Z3.world, X, Q2) && ++g < 40);
        Z3.nodes.set(nid, { id: nid, it, x: +X.toFixed(1), z: +Q2.toFixed(1), up: 0, ax: x, az: z, r });
        nid++;
      }
    };
    this.wild.spawns = spn(SPAWNS);
    nds(this.wild, NODES);
    this.lands = [this.wild];
    for (const k in LANDS) {
      const z = Z2(k, k, { type: "wild" });
      z.spawns = spn(LANDS[k].spawns);
      nds(z, LANDS[k].nodes);
      this.lands.push(z);
    }
  }
  nid() {
    this._id = this._id >= 65e3 ? 1 : this._id + 1;
    return this._id;
  }
  // ---------- запуск ----------
  start() {
    const S3 = this;
    this.http = import_http.default.createServer((q, r) => {
      const u = decodeURIComponent((q.url || "/").split("?")[0]);
      r.setHeader("Access-Control-Allow-Origin", "*");
      if (u === "/info") {
        r.setHeader("Content-Type", "application/json; charset=utf-8");
        return r.end(JSON.stringify(S3.info()));
      }
      if (u.startsWith("/update/") && q.method === "GET") {
        const f = S3.updFile(u.slice(8));
        return f ? import_fs2.default.stat(f, (e, st) => {
          if (e || !st.isFile()) {
            r.statusCode = 404;
            return r.end();
          }
          r.setHeader("Content-Length", st.size);
          import_fs2.default.createReadStream(f).on("error", () => r.destroy()).pipe(r);
        }) : (r.statusCode = 404, r.end());
      }
      r.statusCode = 404;
      r.end("\u0410\u0440\u043A\u0430\u043D\u0443\u043C");
    });
    this.wss = new import_websocket_server.default({ server: this.http, maxPayload: 65536, perMessageDeflate: { threshold: 700, zlibDeflateOptions: { level: 3 } } });
    this.wss.on("connection", (ws, q) => this.connect(ws, q));
    this.wss.on("error", () => {
    });
    return new Promise((res, rej) => {
      this.http.once("error", rej);
      this.http.listen(this.o.port, () => {
        this.o.log(`\u0410\u0440\u043A\u0430\u043D\u0443\u043C: \u0441\u0435\u0440\u0432\u0435\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442, \u043F\u043E\u0440\u0442 ${this.o.port}. \u041A\u043E\u0434 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430: ${this.db.meta.admin}`);
        let last = performance.now(), n = 0;
        this.timer = setInterval(() => {
          const t = performance.now(), dt = Math.min(0.25, (t - last) / 1e3);
          last = t;
          try {
            this.tick(dt, n++);
          } catch (e) {
            this.o.log("\u043E\u0448\u0438\u0431\u043A\u0430 \u0442\u0430\u043A\u0442\u0430: " + e.stack);
          }
          const q = performance.now() - t;
          this.ms = (this.ms || 0) * 0.98 + q * 0.02;
          this.mx = Math.max((this.mx || 0) * 0.999, q);
        }, 50);
        this.saver = setInterval(() => {
          try {
            this.save();
          } catch (e) {
            this.o.log("\u043E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0438: " + e.message);
          }
        }, 12e3);
        res(this);
      });
    });
  }
  // обновление раздаём из папки update рядом с данными, а сервер внутри игры — из файлов самой игры
  updFile(p) {
    const J = (f) => {
      try {
        return JSON.parse(import_fs2.default.readFileSync(f, "utf8"));
      } catch (e) {
        return null;
      }
    }, D = import_path2.default.join(this.o.dir, "update"), W2 = this.o.www, st = this.o.store;
    if (!this.upC || this.now - this.upC.t > 20) {
      const L2 = [];
      let m = J(import_path2.default.join(D, "update.json"));
      if (m) L2.push({ m, d: D });
      if (W2 && (m = J(import_path2.default.join(W2, "update.json")))) {
        L2.push({ m, d: W2 });
        const b = m;
        if (st && (m = J(import_path2.default.join(st, "cur.json")))) L2.push({ m, d: W2, st, b });
      }
      this.upC = { t: this.now, x: L2.sort((a2, b) => b.m.c - a2.m.c)[0] || null };
    }
    const x = this.upC.x;
    if (!x) return null;
    if (p === "update.json" || p === "update.sig") return x.st ? import_path2.default.join(x.st, p === "update.json" ? "cur.json" : "cur.sig") : import_path2.default.join(x.d, p);
    if (!p.startsWith("www/")) {
      for (const k of ["app_apk", "app_exe"]) if (x.m[k] && x.m[k].f === p && !/[\\/]/.test(p)) return import_path2.default.join(x.d, p);
      return null;
    }
    const n = p.slice(4), q = x.m.files[n];
    if (typeof q !== "string" || n.split("/").includes("..")) return null;
    if (x.st && x.b.files[n] !== q) return import_path2.default.join(x.st, "f", q.slice(0, 64));
    return import_path2.default.join(x.d, "www", n);
  }
  info() {
    return { game: "arkanum", v: NETV, name: this.o.name, on: this.byChar.size, max: this.o.max, ms: +(this.ms || 0).toFixed(2), mx: +(this.mx || 0).toFixed(1), upd: this.updFile("update.json") && this.upC.x ? this.upC.x.m.v : "" };
  }
  save() {
    for (const p of this.byChar.values()) this.sync(p);
    this.db.flush();
  }
  stop() {
    clearInterval(this.timer);
    clearInterval(this.saver);
    this.save();
    for (const p of this.P) p.ws.close(this.o.lan ? 4010 : 1001, "stop");
    this.wss.close();
    return new Promise((r) => this.http.close(() => r()));
  }
  tick(dt, n) {
    this.now += dt;
    for (const z of this.zones.values()) z.tick(dt);
    if (n % 2 === 0) {
      const t = Math.round((this.now - this.t0) * 1e3);
      for (const z of this.zones.values()) z.snap(t);
    }
    if (n % 10 === 0) {
      for (const p of this.byChar.values()) if (p.zone) this.vit(p, 0.5);
    }
    if (n % 2 === 1) {
      for (const p of this.byChar.values()) if (p.dirtyR) {
        p.dirtyR = 0;
        this.send(p, { t: "rs", v: Math.round(p.rs || 0), m: this.rsMax(p), f: p.free1 });
      }
    }
    if (n % 20 === 0) {
      this.slow(1);
      this.sysTick();
    }
    if (this.socTick) this.socTick(dt, n);
  }
  slow(dt) {
    this.wbT -= dt;
    this.evT -= dt;
    if (this.wbT <= 0) {
      this.wbT = 1800;
      this.worldBoss();
    }
    if (this.ev) {
      this.ev.left -= dt;
      if (this.ev.left <= 0) {
        this.all({ t: "event", e: null });
        this.ev = null;
      }
    } else if (this.evT <= 0) {
      this.evT = 2400;
      this.event(pick(EVENTS).id);
    }
    for (const [ip, q] of this.ip) if (this.now - q.t > 60) this.ip.delete(ip);
    for (const f of this.duels || []) this.duelTick(f);
    const h = this.hour();
    if (Math.floor(h * 4) !== this._h) {
      this._h = Math.floor(h * 4);
      this.all({ t: "time", h });
    }
  }
  hour() {
    return this.now / 100 % 24;
  }
  // сутки — 40 минут
  isNight() {
    const h = this.hour();
    return h > 21 || h < 5;
  }
  event(id) {
    const e = EVENTS.find((q) => q.id === id);
    if (!e) return;
    this.ev = Object.assign({ left: e.t }, e);
    this.all({ t: "event", e: { id, n: e.n, d: e.d, left: e.t } });
  }
  worldBoss(i) {
    const live2 = WB.map((w, j) => j).filter((j) => {
      const z = this.zones.get(WB[j].z || "arkanum");
      return z.players.size;
    }), W2 = WB[i ?? (live2.length ? live2[ri(0, live2.length - 1)] : ri(0, WB.length - 1))], ZW = this.zones.get(W2.z || "arkanum");
    if ([...ZW.mobs.values()].some((m2) => m2.kind === W2.m)) return;
    const m = ZW.spawn(W2.m, W2.lv, W2.at[0], W2.at[1], { r: 4 });
    m.wr = 12;
    this.all({ t: "sys", s: W2.n + "! \u041C\u0438\u0440\u043E\u0432\u043E\u0439 \u0431\u043E\u0441\u0441, " + W2.lv + " \u0443\u0440\u043E\u0432\u0435\u043D\u044C.", big: 1, at: W2.at, z: ZW.id });
  }
  // ---------- связь ----------
  connect(ws, q) {
    const ip = (q.socket.remoteAddress || "").replace("::ffff:", ""), I = this.ip.get(ip) || { n: 0, t: this.now };
    if (this.now - I.t > 60) {
      I.n = 0;
      I.t = this.now;
    }
    I.n++;
    this.ip.set(ip, I);
    if (this.db.meta.bans["ip:" + ip]) return ws.close(4003, "ban");
    if (I.n > 240 && !this.o.test) return ws.close(4008, "\u043C\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439");
    const p = { ws, ip, id: this.nid(), local: /^(127\.|::1|localhost)/.test(ip), rate: 40, rt: this.now, x: 0, y: 0, z: 0, yaw: 0, sp: 0, f: 0, ver: 1, seen: /* @__PURE__ */ new Map(), seenM: /* @__PURE__ */ new Set(), ef: {}, casts: /* @__PURE__ */ new Map(), cdT: {}, atkT: 0, off: true, raw: (s2) => {
      if (ws.readyState === 1) ws.send(s2);
    }, rawB: (b) => {
      if (ws.readyState === 1 && ws.bufferedAmount < 262144) ws.send(b);
    } };
    this.P.add(p);
    ws.on("message", (d, bin) => {
      try {
        if (bin) {
          if (p.c && d.length === 12 && d[0] === 1) this.onMove(p, decMove(new DataView(d.buffer, d.byteOffset, d.length)));
          return;
        }
        p.rate = Math.min(60, p.rate + (this.now - p.rt) * 25);
        p.rt = this.now;
        if (--p.rate < 0) {
          if (p.rate < -200) ws.close(4008, "\u0444\u043B\u0443\u0434");
          return;
        }
        const m = JSON.parse(d);
        const h = this["m_" + m.t];
        if (!h || typeof m.t !== "string") return;
        if (!p.c && !["hello", "token", "new", "pickc", "delc", "ping", "info"].includes(m.t)) return;
        h.call(this, p, m);
      } catch (e) {
        if (!(e instanceof SyntaxError)) this.o.log("\u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435: " + e.stack.split("\n").slice(0, 3).join(" | "));
      }
    });
    ws.on("close", () => this.drop(p));
    ws.on("error", () => {
    });
    p.raw(JSON.stringify({ t: "hi", v: NETV, id: this.db.meta.id, name: this.o.name, on: this.byChar.size, max: this.o.max, g: this.o.guests ? 1 : 0, lan: this.o.lan ? 1 : 0 }));
  }
  send(p, o) {
    p.raw(JSON.stringify(o));
  }
  err(p, s2) {
    this.send(p, { t: "err", s: s2 });
  }
  all(o) {
    const s2 = JSON.stringify(o);
    for (const p of this.byChar.values()) p.raw(s2);
  }
  castSeen(p, o) {
    const s2 = JSON.stringify(o);
    p.raw(s2);
    if (p.zone) {
      for (const q of p.zone.players) if (q !== p && q.seen.has(p.id)) q.raw(s2);
    }
  }
  m_ping(p, m) {
    this.send(p, { t: "pong", n: m.n });
  }
  m_info(p) {
    this.send(p, Object.assign({ t: "info" }, this.info()));
  }
  drop(p) {
    this.P.delete(p);
    if (!p.c) return;
    this.sync(p);
    this.byChar.delete(p.c.id);
    p.c.last = Date.now();
    this.db.touch(p.c);
    if (p.zone) p.zone.players.delete(p);
    p.off = true;
    this.gone && this.gone(p);
  }
  // ---------- вход ----------
  acc(p) {
    return this.db.acc[p.login];
  }
  m_hello(p, m) {
    const l = String(m.login || "").trim().toLowerCase();
    if (!/^[a-zа-яё0-9_\-.@]{3,32}$/i.test(l)) return this.err(p, "\u041B\u043E\u0433\u0438\u043D: \u043E\u0442 3 \u0434\u043E 32 \u0431\u0443\u043A\u0432 \u0438 \u0446\u0438\u0444\u0440");
    if (typeof m.k !== "string" || m.k.length < 32 || m.k.length > 128) return;
    p.tries = (p.tries || 0) + 1;
    if (p.tries > 8) return p.ws.close(4008, "\u043F\u043E\u043F\u044B\u0442\u043A\u0438");
    let a2 = this.db.acc[l];
    if (m.reg && !(a2 && m.reg === 2)) {
      if (a2) return this.err(p, "\u0422\u0430\u043A\u043E\u0439 \u043B\u043E\u0433\u0438\u043D \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442");
      const salt = token();
      a2 = this.db.acc[l] = { salt, h: hash(m.k, salt), chars: [], made: Date.now() };
    } else {
      if (!a2 || !same(a2.h, hash(m.k, a2.salt))) return this.err(p, "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043B\u043E\u0433\u0438\u043D \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C");
    }
    this.logged(p, l, 1);
  }
  m_token(p, m) {
    const l = String(m.login || "").toLowerCase(), a2 = this.db.acc[l];
    if (!a2 || !a2.tok || typeof m.tok !== "string" || !a2.tok.some((q) => same(q, import_crypto2.default.createHash("sha256").update(m.tok).digest("hex")))) return this.send(p, { t: "notoken" });
    this.logged(p, l);
  }
  logged(p, l, nt) {
    const a2 = this.db.acc[l];
    if (a2.ban) return this.err(p, "\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0430");
    p.login = l;
    let tok;
    if (nt) {
      tok = token();
      a2.tok = (a2.tok || []).slice(-4).concat(import_crypto2.default.createHash("sha256").update(tok).digest("hex"));
      this.db.touchA();
    }
    this.send(p, { t: "acc", login: l, tok, chars: a2.chars.map((id) => {
      const c = this.db.char(id);
      return c && { id, n: c.n, lvl: c.lvl, cls: c.cls, look: c.look, eq: this.pubEq(c), last: c.last };
    }).filter(Boolean) });
  }
  m_new(p, m) {
    const a2 = this.acc(p);
    if (!a2) return;
    if (a2.chars.length >= 3) return this.err(p, "\u041D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u0442\u0440\u0451\u0445 \u0433\u0435\u0440\u043E\u0435\u0432");
    const n = String(m.n || "").trim(), fn = String(m.fn || "").trim(), ln = String(m.ln || "").trim();
    if (!NICK.test(n)) return this.err(p, "\u0418\u0433\u0440\u043E\u0432\u043E\u0435 \u0438\u043C\u044F: 3\u201316 \u0431\u0443\u043A\u0432, \u0446\u0438\u0444\u0440, _ \u0438\u043B\u0438 -");
    if (!NAME.test(fn) || !NAME.test(ln)) return this.err(p, "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0438\u043C\u044F \u0438 \u0444\u0430\u043C\u0438\u043B\u0438\u044E");
    const key = n.toLowerCase();
    if (this.db.meta.names[key]) return this.err(p, "\u0418\u0433\u0440\u043E\u0432\u043E\u0435 \u0438\u043C\u044F \u0437\u0430\u043D\u044F\u0442\u043E");
    const w = WTK.includes(m.w) ? m.w : null, id = this.db.meta.nextChar++;
    const c = { id, n, fn, ln, login: p.login, look: cleanLook(m.look), lvl: 1, xp: 0, pts: 8, stats: Object.fromEntries(STATS2.map((k) => [k, 0])), coins: 30, inv: [{ i: "p_hp1", n: 5 }, { i: "p_home", n: 2 }], eq: {}, sk: {}, sp: 0, cls: null, sub: null, style: newStyle(), cnt: { insts: 0 }, q: {}, qd: {}, fr: [], frq: [], bl: [], mail: [], clan: 0, ach: [], prefs: {}, made: Date.now(), z: "n_market", x: 0, y: 0, yy: 0 };
    if (w) c.eq.weapon = { i: w + "0", u: 0, n: 1, k: token().slice(0, 8) };
    this.db.meta.names[key] = id;
    this.db.chars.set(id, c);
    this.db.touch(c);
    this.db.touchM();
    a2.chars.push(id);
    this.db.touchA();
    this.send(p, { t: "made", id });
    this.enter(p, c);
  }
  m_delc(p, m) {
    const a2 = this.acc(p);
    if (!a2 || !a2.chars.includes(m.id)) return;
    const c = this.db.char(m.id);
    if (!c || this.byChar.has(m.id)) return;
    if (c.clan) return this.err(p, "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0439\u0434\u0438\u0442\u0435 \u0438\u0437 \u043A\u043B\u0430\u043D\u0430");
    a2.chars = a2.chars.filter((q) => q !== m.id);
    delete this.db.meta.names[c.n.toLowerCase()];
    this.db.touchA();
    this.db.touchM();
    this.logged(p, p.login);
  }
  m_pickc(p, m) {
    const a2 = this.acc(p);
    if (!a2 || !a2.chars.includes(m.id) || p.c) return;
    const o = this.byChar.get(m.id);
    if (o) {
      this.send(o, { t: "kick", s: "\u0412\u044B \u0432\u043E\u0448\u043B\u0438 \u0441 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430" });
      o.ws.close(4001, "\u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0445\u043E\u0434");
      this.drop(o);
    }
    const c = this.db.char(m.id);
    if (!c) return this.err(p, "\u0413\u0435\u0440\u043E\u0439 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    try {
      this.enter(p, c);
    } catch (e) {
      this.o.log("\u0441\u0431\u043E\u0439 \u0432\u0445\u043E\u0434\u0430: " + e.stack.split("\n").slice(0, 4).join(" | "));
      this.byChar.delete(c.id);
      if (p.zone) p.zone.players.delete(p);
      p.c = null;
      p.zone = null;
      this.send(p, { t: "noin" });
    }
  }
  enter(p, c) {
    if (this.byChar.size >= this.o.max) return this.err(p, "\u0421\u0435\u0440\u0432\u0435\u0440 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D");
    p.c = c;
    p.admin = p.local || !!this.acc(p).admin;
    c.style = Object.assign(newStyle(), c.style);
    migrateAd(c);
    migrateFist(c);
    this.recalc(p);
    p.hp = c.hp > 0 ? Math.min(c.hp, p.cs.hp) : p.cs.hp;
    p.mp = p.cs.mp;
    p.off = false;
    this.byChar.set(c.id, p);
    this.daily(p);
    this.send(p, { t: "me", id: p.id, c: this.priv(p), h: this.hour(), ev: this.ev && { id: this.ev.id, n: this.ev.n, d: this.ev.d, left: Math.round(this.ev.left) }, admin: p.admin ? 1 : 0, srv: this.o.name });
    try {
      this.came && this.came(p);
    } catch (e) {
      this.o.log("\u0441\u0431\u043E\u0439 \u043F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F: " + e.stack.split("\n").slice(0, 4).join(" | "));
    }
    if (this.rift) this.riftSend(p);
    if (this.taint) this.send(p, { t: "taint", o: { n: this.taint.n, x: this.taint.x, z: this.taint.z, r: this.taint.r, left: Math.round(this.taint.end - this.now) } });
    this.send(p, { t: "outs", L: this.outInfo() });
    p.dirtyR = 1;
    const bz = this.lands.find((z) => z.id === c.z), back = bz && Number.isFinite(c.x) && Number.isFinite(c.zz);
    this.toZone(p, back ? bz : this.hub, back ? [c.x, c.zz] : null);
  }
  daily(p) {
    const c = p.c, d = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (c.day === d) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    c.streak = c.day === y ? Math.min(7, (c.streak || 0) + 1) : 1;
    c.day = d;
    const R = [[["p_hp1", 3]], [["p_mp1", 3]], [["h_mint", 5]], [["p_spd", 1], ["p_str", 1]], [["p_hp2", 3]], [["p_xp", 1]], [["p_xp", 2], ["m_core", 1]]][c.streak - 1], g = 20 * c.streak;
    c.coins += g;
    for (const [i, n] of R) this.give(p, i, n, 1);
    c.dq = [...DAILY].sort(() => Math.random() - 0.5).slice(0, 3).map((q) => {
      let [n, k, a2, t] = q;
      if (k === "kill") {
        const L2 = ALLSP.filter((s2) => Math.abs((s2[1] + s2[2]) / 2 - c.lvl) < 5 && s2[6] > 3);
        a2 = (pick(L2) || ALLSP.filter((s2) => s2[6] > 3).sort((q2, w) => Math.abs(q2[2] - c.lvl) - Math.abs(w[2] - c.lvl))[0])[0];
      }
      return { n, k, a: a2, t, v: 0 };
    });
    p.gift = { d: c.streak, g, R };
    this.db.touch(c);
  }
  priv(p) {
    const c = p.c;
    return { id: c.id, n: c.n, fn: c.fn, ln: c.ln, look: c.look, lvl: c.lvl, xp: c.xp, pts: c.pts, stats: c.stats, coins: c.coins, inv: c.inv, eq: c.eq, sk: c.sk, fs: c.fs || {}, kn: c.kn || [], cp: c.cp || [null, null, null], sp: c.sp, tr: c.tr || {}, ms: c.ms || {}, tp: c.tp || {}, seals: c.seals || [], seal: c.seal || null, pat: c.pat || null, callT: c.callT || 0, dish: c.dish || [], free: c.free || 0, cls: c.cls, sub: c.sub, offer: c.lvl >= 10 && !c.cls ? c.offer = c.offer || offerClasses(c) : null, q: c.q, qd: c.qd, dq: c.dq, ach: c.ach, title: c.title, cnt: c.cnt, clan: c.clan, prefs: c.prefs, hp: Math.round(p.hp), mp: Math.round(p.mp), streak: c.streak, gift: p.gift, st: { kills: c.style.kills, deaths: c.style.deaths, walk: Math.round(c.style.walk), gather: c.style.gather, quests: c.style.quests, pvpw: c.style.pvpw } };
  }
  pubEq(c) {
    const o = {};
    for (const s2 in c.eq) if (c.eq[s2]) o[s2] = c.eq[s2].i;
    if (c.eq.weapon) o.u = c.eq.weapon.u || 0;
    return o;
  }
  pub(p) {
    const c = p.c, k = c.clan && this.db.meta.clans[c.clan];
    return { id: p.id, cid: c.id, n: c.n, lvl: c.lvl, cls: c.cls, sub: c.sub, look: c.look, eq: this.pubEq(c), clan: k ? [k.tag, k.col, k.em] : void 0, ti: c.title, fr: c.free ? 1 : void 0, se: c.seal && c.seal.r > 1 ? [c.seal.id, c.seal.r] : void 0, x: +p.x.toFixed(1), y: +p.y.toFixed(1), z: +p.z.toFixed(1), hide: c.prefs.hide };
  }
  recalc(p) {
    const c = p.c, h = p.cs ? p.hp / p.cs.hp : 1;
    p.cs = calc(c);
    p.path = c.cls ? PATHS[c.cls] : null;
    {
      const o = this.outBonus(p);
      p.cs.luck += o.luck;
      p.cs.b.xp += o.xp;
      p.cs.b.coin += o.coin;
    }
    if (p.ahp) p.cs.hp = Math.round(p.cs.hp * (1 + p.ahp));
    if (p.lvlB !== c.lvl) {
      const f = p.lvlB;
      p.lvlB = c.lvl;
      if (f !== void 0) this.frUpd(p);
    }
    if (p.ef && p.ef.hpb) p.cs.hp = Math.round(p.cs.hp * (1 + p.ef.hpb.v));
    if (p.hp) p.hp = Math.min(p.cs.hp, Math.max(1, Math.round(p.cs.hp * h)));
    p.ver++;
  }
  self(p, ...ks) {
    const c = this.priv(p), o = { t: "c" };
    for (const k of ks) o[k] = c[k];
    this.send(p, o);
    this.db.touch(p.c);
  }
  sync(p) {
    const c = p.c;
    if (!c || !p.zone) return;
    c.hp = Math.round(p.hp);
    if (p.zone.type !== "inst") {
      c.z = p.zone.id;
      c.x = +p.x.toFixed(1);
      c.zz = +p.z.toFixed(1);
    }
    this.db.touch(c);
  }
  nameOf(id) {
    const c = this.db.char(id);
    return c ? c.n : "\u2014";
  }
  // ---------- миры ----------
  frUpd(p) {
    for (const id of p.c.fr || []) {
      const q = this.byChar.get(id);
      if (q) this.send(q, { t: "fr1", f: this.mini(p.c.id) });
    }
  }
  toZone(p, Z2, at) {
    if (p.zone) {
      p.zone.players.delete(p);
      for (const m of p.zone.mobs.values()) m.thr.delete(p);
    }
    p.zone = Z2;
    if (this.byChar.get(p.c.id) === p) this.frUpd(p);
    p.seen.clear();
    p.seenM.clear();
    p.ready = false;
    p.casts.clear();
    p.ef.stealth = void 0;
    const d = Z2.world === "n_market" ? [rnd(-3, 3), 26 + rnd(-2, 2)] : Z2.world === "arkanum" ? [rnd(-2, 2), -55] : LANDS[Z2.world] ? LANDS[Z2.world].tele.at : [0, 0];
    const q = at || (Z2.I ? Z2.I.in : d);
    p.x = q[0] + (at ? 0 : rnd(-0.8, 0.8));
    p.z = q[1];
    p.y = 0;
    p.tpT = this.now + 4;
    p.safe = Z2.safe || 0;
    Z2.players.add(p);
    this.sync(p);
    this.send(p, { t: "zone", z: Z2.id, w: Z2.world, ty: Z2.type, x: p.x, zz: p.z, inst: Z2.iid, hard: Z2.hard, lv: Z2.lv, nodes: Z2.nodes.size ? [...Z2.nodes.values()].filter((n) => n.up < this.now).map((n) => [n.id, n.it, n.x, n.z]) : void 0, boss: [...Z2.mobs.values()].filter((m) => m.K.wb).map((m) => [m.kind, m.x, m.z]) });
    if (p.party) this.partySend && this.partySend(p.party);
  }
  m_ready(p) {
    p.ready = true;
    const Z2 = p.zone;
    if (Z2.type === "inst") {
      if (!Z2.started) {
        Z2.started = 1;
        Z2.instStart();
      } else if (Z2.cur) this.send(p, { t: "stage", i: Z2.stage, n: Z2.I.st.length, s: Z2.cur.t, at: Z2.cur.at, tower: Z2.I.tower });
    }
  }
  m_go(p, m) {
    if (p.zone.type === "inst") return this.leaveInst(p);
    if (p.dead || this.now - (p.combat || 0) < 6 && !p.zone.safe && !p.safe) return this.err(p, "\u041D\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F");
    const rd = ROAD[m.to];
    if (rd && (p.zone.id !== rd.from || Math.hypot(p.x - rd.p[0], p.z - rd.p[1]) > 9)) return;
    const T = rd || TELE[m.to];
    if (!T) return;
    if (T.lv > p.c.lvl) return this.err(p, "\u041D\u0443\u0436\u0435\u043D " + T.lv + " \u0443\u0440\u043E\u0432\u0435\u043D\u044C");
    if (T.c && !p.zone.safe && !p.safe) return this.err(p, "\u041F\u043E\u0440\u0442\u0430\u043B \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0438\u0437 \u0433\u043E\u0440\u043E\u0434\u0430, \u0441 \u0440\u044B\u043D\u043A\u0430 \u0438\u043B\u0438 \u0441\u043E \u0441\u0442\u043E\u044F\u043D\u043A\u0438");
    if (T.c) {
      if (p.c.coins < T.c) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
      p.c.coins -= T.c;
      this.self(p, "coins");
    }
    this.toZone(p, this.zones.get(T.z), T.at);
  }
  onMove(p, m) {
    if (p.dead || !p.ready) return;
    const dt = Math.max(0.02, this.now - (p.mvT || this.now)), d = Math.hypot(m.x - p.x, m.z - p.z);
    p.mvT = this.now;
    p.bud = Math.min(26, (p.bud ?? 14) + dt * 15 * p.cs.spd);
    if (this.now < (p.tpT || 0)) {
      if (d > 30) return;
    } else {
      p.bud -= d;
      if (p.bud < 0) {
        p.bud = 10;
        p.tpT = this.now + 0.5;
        return this.send(p, { t: "pos", x: p.x, z: p.z });
      }
    }
    p.x = m.x;
    p.y = m.y;
    p.z = m.z;
    p.yaw = m.yaw;
    p.sp = m.sp;
    p.f = m.f;
    if (d < 6) {
      const c = p.c;
      c.style.walk += d;
      this.temper(p, "foot", d / 60);
      p.wk = (p.wk || 0) + d;
      if (p.wk > 25) {
        this.duty(p, "walk", Math.round(p.wk));
        p.wk = 0;
      }
    }
    if (m.f & F.dodge) {
      if (!p.dg) {
        p.dg = this.now;
      }
      if (this.now - p.dg > 0.75) p.f &= ~F.dodge;
    } else if (p.dg && this.now - p.dg > 0.3) p.dg = 0;
    if (p.zone.type === "wild") {
      p.safe = safeAt(p.zone.id, p.x, p.z);
      this.goCheck(p);
    }
  }
  goCheck(p) {
    if ((p.gcT || 0) > this.now) return;
    p.gcT = this.now + 0.7;
    for (const id in p.c.q) {
      const Q2 = QUESTS2[id];
      if (!Q2) continue;
      Q2.goal.forEach((g, i) => {
        if (g[0] === "go" && !p.c.q[id][i] && g[1] === p.zone.id && Math.hypot(p.x - g[2], p.z - g[3]) < g[4]) {
          p.c.q[id][i] = 1;
          this.self(p, "q");
          this.send(p, { t: "qup", id });
        }
      });
    }
  }
  // ---------- состояние героя ----------
  buffOf(p, k) {
    let v = 0;
    if (p.ef.buff) for (const b of p.ef.buff) v += b[k] || 0;
    return v;
  }
  vit(p, dt) {
    const now = this.now, ef = p.ef;
    if (p.dead) return;
    this.rsTick(p, dt);
    this.climate(p, dt);
    if (p.dead) return;
    for (const k in ef) {
      if (k === "buff") {
        ef.buff = ef.buff.filter((b) => b.end > now);
        if (!ef.buff.length) delete ef.buff;
      } else if (ef[k] && ef[k].end < now) {
        delete ef[k];
        if (k === "hpb") this.recalc(p);
        p.dirtyE = 1;
      }
    }
    const ic = now - (p.combat || -99) < 6;
    let h = ic ? 0 : p.cs.hp * (p.zone.safe ? 0.06 : 0.022);
    h += p.cs.hp * this.buffOf(p, "regen") + (ef.regen ? p.cs.hp * ef.regen.v : 0) + (ef.hot ? ef.hot.v : 0);
    if (h && p.hp < p.cs.hp) {
      p.hp = Math.min(p.cs.hp, p.hp + h * dt * (1 + p.cs.b.healin));
      p.dirtyV = 1;
    }
    if (p.mp < p.cs.mp) {
      p.mp = Math.min(p.cs.mp, p.mp + p.cs.regMP * dt * (ic ? 1 : 2.4));
      p.dirtyV = 1;
    }
    if (p.dirtyV) {
      p.dirtyV = 0;
      this.send(p, { t: "v", hp: Math.round(p.hp), mp: Math.round(p.mp), mx: p.cs.hp, mm: p.cs.mp, sh: p.sh > 0 ? Math.round(p.sh) : void 0 });
    }
    if (p.sh > 0 && p.shT < now) p.sh = 0;
  }
  buff(p, b, t, id, from) {
    p.ef.buff = (p.ef.buff || []).filter((q) => q.id !== id);
    p.ef.buff.push(Object.assign({ id, end: this.now + t }, b));
    this.send(p, { t: "buff", id, d: t, b });
    this.castSeen(p, { t: "fxp", p: p.id, k: "buff", s: id });
  }
  heal(to, from, v, q) {
    if (to.dead) return;
    v *= 1 + (to.cs.b.healin || 0);
    if (from && from.c && !q) {
      v *= 1 + this.rb(from, "heal");
      const fb = from.cs.b;
      if (v > 4) this.rg(from, "heal");
      if (fb.healdmg) {
        for (const m of to.zone.mobs.values()) if (m.hp > 0 && m.st !== "idle" && d2(m, to) < 5.5) {
          to.zone.hurt(m, from, Math.max(1, Math.round(v * fb.healdmg)), { dot: "echo" });
          break;
        }
      }
      if (fb.overheal && to.hp + v > to.cs.hp) {
        to.sh = Math.min(to.cs.hp * 0.35, Math.max(to.sh || 0, 0) + (to.hp + v - to.cs.hp) * fb.overheal);
        to.shT = this.now + 10;
        to.dirtyV = 1;
      }
    }
    if (to.cs.b.sharehp && to.party && q !== 2) {
      let w = null;
      for (const x of to.party.L) if (x !== to && x.zone === to.zone && !x.dead && d2(x, to) < 20 && (!w || x.hp / x.cs.hp < w.hp / w.cs.hp)) w = x;
      if (w) this.heal(w, to, v * to.cs.b.sharehp, 2);
    }
    const r = Math.min(to.cs.hp - to.hp, v);
    if (r <= 0) return;
    to.hp += r;
    to.dirtyV = 1;
    if (from && from.c && r > 1) {
      from.c.style.heal += from === to ? r * 0.25 : r;
      if (from !== to) {
        for (const m of to.zone.mobs.values()) if (m.thr.has(to)) m.thr.set(from, (m.thr.get(from) || 0) + r * 0.5);
      }
    }
    if (r > 2) this.castSeen(to, { t: "heal", p: to.id, v: Math.round(r) });
  }
  die(p, by) {
    if (this.cheat(p)) return;
    p.hp = 0;
    p.rs = 0;
    p.dirtyR = 1;
    p.dead = true;
    p.c.style.deaths++;
    p.ef = {};
    p.guard = null;
    p.gd = 0;
    for (const m of p.zone.mobs.values()) m.thr.delete(p);
    if (p.duel && this.duelEnd) this.duelEnd(p.duel, p);
    let ls = 0;
    if (p.c.lvl >= 10 && p.zone.type !== "inst" && !(by && by.c)) {
      ls = Math.min(p.c.xp, Math.round(xpNeed(p.c.lvl) * 0.03));
      p.c.xp -= ls;
    }
    this.castSeen(p, { t: "pdead", p: p.id });
    this.send(p, { t: "dead", by: by && by.K ? by.K.n : by && by.c ? by.c.n : "", ls, inst: p.zone.type === "inst" });
    if (ls) this.self(p, "xp");
    this.achv(p);
    if (by && by.c) {
      this.pvpKill && this.pvpKill(by, p);
      if (by.c.free && p.c.free) this.freeKill(by, p);
    }
  }
  m_resp(p) {
    if (!p.dead) return;
    p.dead = false;
    p.hp = Math.round(p.cs.hp * (p.cs.b.revive ? 0.9 : 0.6));
    p.mp = Math.round(p.cs.mp * 0.5);
    p.dirtyV = 1;
    p.safeT = this.now;
    const Z2 = p.zone;
    if (Z2.type === "inst") {
      p.x = Z2.I.in[0];
      p.z = Z2.I.in[1];
    } else {
      const S3 = [[0, -57], [-99, -186], [148, -214]];
      const q = Z2.safe ? [0, 26] : S3.reduce((a2, b) => Math.hypot(b[0] - p.x, b[1] - p.z) < Math.hypot(a2[0] - p.x, a2[1] - p.z) ? b : a2);
      p.x = q[0];
      p.z = q[1];
    }
    p.tpT = this.now + 3;
    p.noagg = this.now + 5;
    this.castSeen(p, { t: "alive", p: p.id, x: p.x, z: p.z, hp: p.hp });
  }
  revive(p, k = 0.4) {
    if (!p.dead) return;
    p.dead = false;
    p.hp = Math.round(p.cs.hp * k);
    p.dirtyV = 1;
    p.noagg = this.now + 3;
    this.castSeen(p, { t: "alive", p: p.id, x: p.x, z: p.z, hp: p.hp, here: 1 });
  }
  // ---------- бой ----------
  power(p, sk, m) {
    const cs2 = p.cs, b = cs2.b, mag = sk ? sk.ty !== "ad" && (sk.wk === "staff" || sk.wk === "tome" || !WT4[sk.wk] && cs2.mpow > cs2.pow) : cs2.W.mag;
    let v = mag ? cs2.mpow : cs2.pow, k = 1 + this.buffOf(p, "dmg") + (p.ef.dmg ? p.ef.dmg.v : 0);
    const pn = p.party ? p.party.L.length : 1;
    if (pn === 2) k += b.duo || 0;
    if (pn > 2) k += b.party || 0;
    if (b.rage) k += b.rage * (1 - p.hp / cs2.hp);
    const n = this.isNight();
    if (n && b.nightb) k += b.nightb;
    if (!n && b.dayb) k += b.dayb;
    if (p.zone.type === "inst") k += b.inst || 0;
    if (m && m.K && m.K.boss) k += this.buffOf(p, "boss");
    const cl = p.c.clan && this.db.meta.clans[p.c.clan];
    if (cl) k += CLAN_BUFF(cl.lvl).dmg;
    if (b.crowd2) k += 0;
    if (p.ef.stealth && p.ef.stealth.first) {
      k *= 2;
      p.ef.stealth = void 0;
      this.send(p, { t: "unhide" });
      p.ver++;
    }
    if (p.perfect && this.now - p.perfect < 1) {
      k *= 1.25 + (b.counter || 0);
    }
    return v * k;
  }
  land(p, m, mul, o = {}) {
    const cs2 = p.cs;
    const b0 = cs2.b;
    let c = cs2.crit + this.buffOf(p, "crit") + (o.crit || 0) + this.rb(p, "crit") + (m.ef && m.ef.known && m.ef.known.by === p ? m.ef.known.c : 0);
    if (b0.firstcrit && m.hp >= m.hpMax * 0.999) c = 1;
    if (p.sure) {
      if (p.sure > this.now) {
        c = 1;
        for (const q of p.zone.mobs.values()) if (q.ef.peace && q.ef.peace.by === p) delete q.ef.peace;
      }
      p.sure = 0;
    }
    let hx = 0;
    if (b0.fifth) {
      p.hitN = (p.hitN || 0) + 1;
      if (p.hitN % 5 === 0) hx = b0.fifth;
    }
    if (p.dashB && this.now < p.dashB) {
      hx += 1;
      p.dashB = 0;
    }
    let v = this.power(p, o.sk, m) * mul * (1 + this.dmgK(p, m, o)) * (1 + hx) * rnd(0.93, 1.07);
    const back = m.thr && Math.abs((Math.atan2(p.x - m.x, p.z - m.z) - m.yaw + 9.42) % 6.283 - 3.1416) > 2.1;
    if (back && cs2.w === "daggers") {
      v *= 1.7;
      p.c.style.back++;
    }
    if (back && o.sk && o.sk.bs) v *= 2;
    const cr = Math.random() < c;
    if (cr) {
      v *= cs2.critK * (b0.megacrit && Math.random() < b0.megacrit ? 2 : 1);
      p.c.style.crit++;
    }
    if (o.exec && m.hp < m.hpMax * 0.35) v *= 1 + o.exec;
    if (m.brk > this.now) v *= 1.3;
    {
      const pk = this.perkK(p, m);
      if (pk) v *= 1 + pk;
    }
    const lvd = m.lv - p.c.lvl;
    if (lvd > 3) v *= Math.max(0.35, 1 - (lvd - 3) * 0.09);
    v *= 100 / (100 + (m.K.def || 0) * 2 * (1 - (cr && b0.critpen ? 1 : Math.min(1, +o.pen || 0))));
    if (cs2.b.stun && Math.random() < cs2.b.stun * 0.25) p.zone.effect(m, p, { stun: 0.8 });
    if (cs2.W.stun && !o.sk && Math.random() < cs2.W.stun * 0.5) p.zone.effect(m, p, { stun: 0.7 });
    if (o.kb && !m.K.boss) {
      const a2 = Math.atan2(m.x - p.x, m.z - p.z), q = o.kb / (m.K.rad * 1.6 + 0.5) * (o.pull ? -1 : 1);
      m.kv = [Math.sin(a2) * q, Math.cos(a2) * q];
    }
    const V = Math.max(1, Math.round(v));
    const R = p.zone.hurt(m, p, V, { crit: cr, leech: o.leech, skill: o.sk, po: o.po, big: o.kb > 9 });
    this.perks(p, m, V, Object.assign({ cr }, o));
    if (cs2.w === "fist") this.school(p, m, V, o);
    this.mastery(p, o.sk ? 0.5 : 1);
    this.after(p, m, V, { cr, back, sk: o.sk, third: o.third, dbl: o.dbl });
    return R;
  }
  mobsOf(p, L2, r) {
    const o = [];
    if (!Array.isArray(L2) || p.safe && p.zone.type === "wild") return o;
    for (const id of L2.slice(0, 24)) {
      const m = p.zone.mobs.get(id);
      if (m && m.hp > 0 && d2(p, m) < r + m.K.rad + 2.2) o.push(m);
    }
    return o;
  }
  plsOf(p, L2, r) {
    const o = [];
    if (!Array.isArray(L2)) return o;
    for (const id of L2.slice(0, 12)) for (const q of p.zone.players) if (q.id === id && q !== p && !q.dead && this.canPvp(p, q) && d2(p, q) < r + 2.6) o.push(q);
    return o;
  }
  canPvp(a2, b) {
    if (a2.duel && a2.duel === b.duel && a2.duel.on) return true;
    if (a2.party && a2.party === b.party) return false;
    if (a2.zone.safe) return this.inRing(a2) && this.inRing(b);
    if (a2.zone.type !== "wild" || a2.safe || b.safe) return false;
    return !!(a2.c.free && b.c.free) || !!(this.atWar && this.atWar(a2, b));
  }
  inRing(p) {
    return p.zone.id === "n_market" && Math.hypot(p.x - 44, p.z) < 11.5;
  }
  hitP(p, q, mul, o = {}) {
    if (q.f & F.dodge || q.inv > this.now) {
      this.send(q, { t: "ev", k: "dodge" });
      return;
    }
    const tk = this.takeK(q, p);
    if (!tk) return;
    let v = this.power(p, o.sk) * mul * (1 + this.dmgK(p, null, o) * 0.6) * tk * 0.55 * q.cs.red * (1 + (p.cs.b.pvp || 0)) * rnd(0.93, 1.07);
    const cr = Math.random() < p.cs.crit + this.buffOf(p, "crit");
    if (cr) v *= 1.5;
    if (q.guard && q.guard.t > this.now) v *= 1 - q.guard.k;
    {
      const b = p.zone.block(q, p, v, "");
      if (b === true) {
        this.send(p, { t: "ev", k: "parried" });
        return;
      }
      v = b;
    }
    v = Math.max(1, Math.round(v));
    p.combat = q.combat = this.now;
    if (q.duel && q.duel === p.duel && q.hp - v <= q.cs.hp * 0.08) {
      q.hp = Math.max(1, Math.round(q.cs.hp * 0.08));
      this.duelEnd(q.duel, q);
      v = 0;
    } else {
      v = this.onHurt(q, v, null);
      q.hp -= v;
      this.rg(p, "hit");
      if (cr) this.rg(p, "crit");
    }
    this.castSeen(q, { t: "ph", p: q.id, v, by: p.id, c: cr ? 1 : void 0, hp: Math.max(0, Math.round(q.hp)) });
    if (q.hp <= 0) this.die(q, p);
  }
  m_atk(p, m) {
    if (p.dead || p.zone.type === void 0) return;
    const W2 = p.cs.W, ci = clamp(m.c | 0, 0, W2.chain.length - 1), A3 = W2.chain[ci], ch = m.ch ? clamp(+m.ch || 0, 0, 1) : 0, gap = A3[1] / ((W2.sp || 1) * 1.05) * 0.62;
    if (this.now - p.atkT < gap) return;
    p.atkT = this.now;
    const mul = ch ? 1.3 + ch * 1.5 : A3[4], last = ci === W2.chain.length - 1, r = W2.ranged ? W2.r + 3 : W2.r + (ch ? 0.8 : 0);
    p.atN = (p.atN || 0) + 1;
    const L2 = this.mobsOf(p, m.m, r);
    for (const q of W2.ranged && !W2.pierce ? L2.slice(0, 3) : L2) this.land(p, q, mul, { kb: ch ? 9 : last ? 4 : 1.6, ch, fin: last && !ch, third: p.atN % 3 === 0, leech: W2.leech, po: (PO[p.cs.w] || 9) * (ch ? 1.6 + ch * 1.6 : last ? 1.7 : 1) });
    for (const q of this.plsOf(p, m.p, r)) this.hitP(p, q, mul, { ch, fin: last });
  }
  m_sw(p, m) {
    if (p.dead) return;
    const s2 = JSON.stringify({ t: "sw", p: p.id, c: m.c | 0, y: +(+m.y || 0).toFixed(2), ch: m.ch ? 1 : void 0, tx: m.tx, tz: m.tz });
    for (const q of p.zone.players) if (q !== p && q.seen.has(p.id) && d2(p, q) < 55) q.raw(s2);
  }
  m_cast(p, m) {
    if (p.dead) return;
    const c = p.c, id = String(m.s), now = this.now;
    if (!skillKnown(c, id)) return;
    const kk = c.sk[id] || { r: 1, v: 0 }, s2 = skill(id, kk.v, kk.r, p.cs.b);
    const cdr = 1 - Math.min(0.55, p.cs.b.cdr + this.buffOf(p, "cdr") + this.rb(p, "cdr")), cd = p.cdT[id] || (p.cdT[id] = { n: 0, t: 0 });
    const cm = m.cm && p.combo && p.combo.end > now && p.combo.L[p.combo.i] === id ? p.combo : null;
    if (m.cm && !cm) return this.send(p, { t: "nocast", s: id, cm: 1 });
    const fr = cm ? cm.k0 * (1 + cm.g * cm.i++) : this.freeAd(p, s2, 1);
    if (!fr && cd.t > now + 0.25) return this.send(p, { t: "nocast", s: id, cd: +(cd.t - now).toFixed(1) });
    const pf = p.cs.b.peakfree && p.path && p.rs >= this.rsMax(p) - 0.5, mpC = pf || fr ? 0 : s2.mp;
    if (p.mp < mpC) return this.send(p, { t: "nocast", s: id, mp: 1 });
    const rc = p.free1 || !p.path ? 0 : s2.rc || 0;
    if ((p.rs || 0) < rc) return this.send(p, { t: "nocast", s: id, rs: 1 });
    if (s2.gold) {
      if (c.coins < s2.gold) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
      c.coins -= s2.gold;
      this.self(p, "coins");
    }
    if (s2.charges && !cd.w) {
      cd.w = now + 5;
      cd.n = 1;
    } else if (s2.charges && cd.w > now && cd.n < s2.charges - 1) cd.n++;
    else if (!fr) {
      cd.t = now + s2.cd * cdr;
      cd.n = 0;
      cd.w = 0;
      p.mp -= mpC;
      if (mpC) this.temper(p, "vein", mpC / p.cs.mp * 2.2);
    }
    p.dirtyV = 1;
    let rk = fr || 1;
    if (p.path && (s2.rc || s2.ra)) {
      const all = s2.ra ? Math.max(rc, p.rs || 0) : rc;
      if (s2.ra) rk *= 1 + s2.ra * (p.free1 && !p.rs ? 0.3 : (p.rs || 0) / 100);
      if (p.free1) {
        p.free1 = 0;
        if (s2.ra) this.rsAdd(p, -(p.rs || 0) * 0.5);
        p.dirtyR = 1;
      } else {
        this.rsAdd(p, -all);
        if (p.cs.b.rsback) this.rsAdd(p, all * p.cs.b.rsback);
      }
      if (all >= 20 && p.cs.b.spendcd) this.cut(p, p.cs.b.spendcd, id);
    }
    if (s2.rg) this.rsAdd(p, s2.rg * (1 + (p.cs.b.rsg || 0)));
    this.rg(p, "cast");
    if (p.lastS !== id) p.vary = Math.min(5, (p.vary || 0) + 1);
    else p.vary = 0;
    p.lastS = id;
    p.castN = (p.castN || 0) + 1;
    p.castT = now;
    if (s2.ty === "leap") {
      p.leapT = now;
      if (p.cs.b.leapcd) this.cut(p, p.cs.b.leapcd, id);
    }
    if (p.cs.b.dashdbl && (s2.ty === "dash" || s2.ty === "leap" || s2.ty === "blink")) p.dashB = now + 3;
    if (s2.undying && s2.ty === "buff") p.undy = now + s2.t;
    if (s2.evade) p.evade = { t: now + s2.t, k: s2.evade };
    const cid = p.cid = (p.cid || 0) + 1;
    if (s2.ty === "ad" && p.cs.b.copyk) rk *= 1 + p.cs.b.copyk;
    p.casts.set(cid, { s: s2, t: now, mx: maxHits(s2), h: /* @__PURE__ */ new Map(), end: now + Math.max(4, (s2.dur || 0) + (s2.t && s2.ty === "orbit" ? s2.t : 0) + 3), dice: s2.dice ? rnd(0.5, s2.dice > 1 ? s2.dice : 8) : 1, rk, dbl: p.cs.b.thirdcast && p.castN % 3 === 0, pain: s2.pain ? p.pain || 0 : 0 });
    if (s2.pain) p.pain = 0;
    for (const [k, q] of p.casts) if (q.end < now) p.casts.delete(k);
    this.send(p, { t: "ok", s: id, c: cid, fr: fr ? 1 : void 0, cd: fr ? 0 : s2.charges && cd.w > now && cd.n ? 0 : +(s2.cd * cdr).toFixed(2) });
    if (s2.ty === "combo") p.combo = { L: comboOf(c), i: 0, end: now + 10, k0: s2.k0 * (1 + (s2.rank - 1) * 0.12), g: s2.grow };
    if (id === "f_mantra") this.mantra(p, s2);
    const gid = s2.ty === "grab" ? this.grab(p, s2, cid, m) : 0;
    if (s2.ty === "grab" && !gid) p.inv = now + s2.n * s2.dt * 0.6;
    const x = clamp(+m.x || p.x, p.x - 30, p.x + 30), z = clamp(+m.z || p.z, p.z - 30, p.z + 30);
    {
      const o = JSON.stringify({ t: "cast", p: p.id, s: id, v: kk.v, y: +(+m.y || 0).toFixed(2), x: +x.toFixed(1), z: +z.toFixed(1), g: s2.ty === "grab" ? gid || void 0 : void 0, a: p.cs.b.area ? +p.cs.b.area.toFixed(2) : void 0, pk: p.cs.b.petk || void 0 });
      for (const q of p.zone.players) if (q !== p && q.seen.has(p.id)) q.raw(o);
    }
    if (s2.cost && !fr) {
      p.hp = Math.max(1, p.hp - p.cs.hp * s2.cost);
    }
    if (s2.inv && s2.ty !== "ad") p.inv = now + (s2.inv > 1 ? s2.inv : 1.2);
    if (["dash", "leap", "blink"].includes(s2.ty)) p.tpT = now + 1.6;
    const pw = p.party ? p.party.L : [p], nearP = (r) => pw.filter((q) => q.zone === p.zone && !q.dead && d2(q, p) < r), pb = 1 + (p.cs.b.pbuff || 0);
    if (s2.ty === "buff" || s2.buff && s2.ty !== "zone" && s2.ty !== "ad") {
      const T = s2.party ? nearP(22) : s2.near ? [p, ...nearP(25).filter((q) => q !== p).sort((a2, b2) => d2(a2, p) - d2(b2, p)).slice(0, 1)] : [p];
      const b = {};
      for (const k in s2.buff || {}) b[k] = s2.buff[k] * (s2.party ? pb : 1);
      for (const q of T) {
        if (Object.keys(b).length) this.buff(q, b, s2.t || 5, id, p);
        if (s2.shield) {
          q.sh = q.cs.hp * s2.shield;
          q.shT = now + s2.t;
          q.dirtyV = 1;
        }
      }
    }
    if (s2.ty === "heal") {
      const v = (s2.pct ? p.cs.hp * s2.pct * p.cs.heal : Math.max(p.cs.mpow, p.cs.pow * 0.8) * s2.mul * p.cs.heal) * rk;
      if (s2.cleanse) for (const q of nearP(s2.r)) {
        delete q.ef.slow;
        delete q.ef.weakp;
        q.ef.regen = { v: 0.012, end: now + 5 };
      }
      const T = s2.self ? [p] : s2.one ? nearP(s2.r).sort((a2, b) => a2.hp / a2.cs.hp - b.hp / b.cs.hp).slice(0, 1) : nearP(s2.r);
      for (const q of T) {
        if (s2.hot) {
          q.ef.hot = { v: v / s2.hot, end: now + s2.hot };
        } else this.heal(q, p, v);
      }
      if (s2.revive) {
        for (const q of p.zone.players) if (q.dead && d2(q, p) < s2.r) this.revive(q, 0.5);
      }
    }
    if (s2.ty === "ad") this.castAd(p, s2, now);
    else if (s2.gen || ["study", "mirror", "weak", "sign"].includes(s2.ty)) this.castGen(p, s2, now, m);
    if (s2.ty === "guard") {
      p.guard = { t: now + s2.t, k: s2.k, ret: s2.ret };
      if (s2.party) {
        for (const q of nearP(12)) if (q !== p) q.guard = { t: now + s2.t, k: s2.k };
      }
    }
    if (s2.ty === "stealth") {
      for (const q of s2.party ? nearP(12) : [p]) {
        q.ef.stealth = { end: now + s2.t, first: s2.first };
        q.ver++;
        this.send(q, { t: "hide", d: s2.t });
        for (const mb of p.zone.mobs.values()) mb.thr.delete(q);
      }
    }
    if (s2.taunt) {
      for (const mb of p.zone.mobs.values()) if (d2(mb, p) < 14) mb.thr.set(p, Math.max(0, ...mb.thr.values()) * 1.4 + 50);
    }
    if (s2.resetAll) {
      for (const k in p.cdT) if (k !== id) p.cdT[k].t = 0;
      this.send(p, { t: "cdreset" });
    }
    if (s2.ty === "zone" && (s2.buff || s2.heal || s2.peace || s2.cage || s2.undying)) {
      let a2 = 9;
      const zx = s2.D ? x : p.x, zz = s2.D ? z : p.z, Z2 = p.zone;
      Z2.fx.push({ t: 0, fn: (f, dt) => {
        a2 += dt;
        if (a2 >= 1) {
          a2 = 0;
          for (const q of Z2.players) if (!q.dead && (q === p || p.party && q.party === p.party) && Math.hypot(q.x - zx, q.z - zz) < s2.r + 0.5) {
            if (s2.buff) {
              q.ef.buff = (q.ef.buff || []).filter((w) => w.id !== id);
              q.ef.buff.push(Object.assign({ id, end: this.now + 1.6 }, s2.buff));
            }
            if (s2.heal) this.heal(q, p, q.cs.hp * s2.heal);
            if (s2.undying) q.undy = this.now + 1.6;
          }
          for (const mb of Z2.mobs.values()) if (Math.hypot(mb.x - zx, mb.z - zz) < s2.r + 0.6) {
            if (s2.peace && !mb.K.boss) mb.ef.peace = { t: 1.4 };
          }
        }
        if (s2.cage) for (const mb of Z2.mobs.values()) {
          const d = Math.hypot(mb.x - zx, mb.z - zz);
          if (mb.caged === cid || d < s2.r) {
            mb.caged = cid;
            if (d > s2.r - 0.3) {
              mb.x = zx + (mb.x - zx) / d * (s2.r - 0.4);
              mb.z = zz + (mb.z - zz) / d * (s2.r - 0.4);
            }
          }
        }
        return f.t > s2.dur;
      } });
    }
  }
  m_hit(p, m) {
    const C2 = p.casts.get(m.c);
    if (!C2 || C2.end < this.now || p.dead) return;
    const s2 = C2.s, far = Math.max(s2.r || 0, s2.rng || 0) + Math.max(s2.L || 0, Math.abs(s2.D || 0)) + (s2.R || 0) + (s2.pullR || 0) + 5;
    if (m.pull) {
      for (const q of this.mobsOf(p, m.m, far)) if (!q.K.boss) {
        const x = +m.x || p.x, z = +m.z || p.z, a2 = Math.atan2(x - q.x, z - q.z), d = Math.hypot(x - q.x, z - q.z);
        if (d > 1.2) q.kv = [Math.sin(a2) * Math.min(9, d * 3), Math.cos(a2) * Math.min(9, d * 3)];
      }
      if (!s2.mul) return;
      if (m.pull === 2) return;
    }
    const M3 = this.mobsOf(p, m.m, far), Q2 = this.plsOf(p, m.p, far);
    for (const q of [...M3, ...Q2]) {
      const n = C2.h.get(q.id) || 0;
      if (n >= C2.mx) continue;
      C2.h.set(q.id, n + 1);
      let mul = (m.b ? s2.mul2 || s2.mul * 0.8 : s2.mul) * C2.dice * C2.rk;
      if (s2.gold) mul *= 1 + Math.min(1.5, p.c.coins / 2e4);
      if (s2.ty === "ad") mul *= this.adK(p, q, s2, n, M3.length + Q2.length);
      if (q.c) {
        this.hitP(p, q, mul, { sk: s2 });
        continue;
      }
      if (s2.pain) {
        p.zone.hurt(q, p, Math.max(1, Math.round(C2.pain * s2.pain + p.cs.pow * 0.6)), { skill: s2 });
        continue;
      }
      if (mul > 0) {
        this.land(p, q, mul, { sk: s2, dbl: C2.dbl, kb: s2.pull ? 0 : s2.kb, po: s2.po || Math.min(34, 7 * Math.sqrt(Math.max(0.2, mul)) + (s2.st && s2.st.stun ? 12 : 0)), crit: s2.crit, leech: s2.leech, exec: s2.exec, pen: s2.pen });
      }
      if (s2.party && s2.ty === "beam" && n === 0) for (const w of this.pals(p, 16)) this.heal(w, p, p.cs.mpow * s2.mul * 0.18);
      if (q.hp > 0) p.zone.effect(q, p, s2.st, s2.bleedK);
      else if (s2.reset) {
        p.cdT[s2.id].t = 0;
        this.send(p, { t: "cdreset", s: s2.id });
      }
      if (s2.steal && q.K && !q.stolen) {
        q.stolen = 1;
        const g = Math.round(mobCoin(q.lv) * 5);
        p.c.coins += g;
        this.self(p, "coins");
        this.send(p, { t: "loot", c: g });
      }
    }
  }
  // ---------- награды ----------
  luckOf(p) {
    return 1 + p.cs.luck + this.rb(p, "luck") + (this.ev && this.ev.loot || 0);
  }
  gain(p, xp, c) {
    const cs2 = p.cs, cl = p.c.clan && this.db.meta.clans[p.c.clan], B2 = cl ? CLAN_BUFF(cl.lvl) : { xp: 0, coin: 0 };
    xp = Math.round(xp * (1 + cs2.b.xp + B2.xp + (p.ef.xp ? p.ef.xp.v : 0) + (this.ev && this.ev.xp || 0)));
    c = Math.round(c * (1 + cs2.b.coin + B2.coin + (cs2.st.cha || 0) * 4e-3));
    if (c) p.c.coins += c;
    if (xp) this.addXP(p, xp);
    this.send(p, { t: "gain", xp, c });
    this.self(p, "xp", "coins");
  }
  addXP(p, n) {
    const c = p.c;
    if (c.lvl >= CAP) return;
    c.xp += n;
    let up = 0;
    while (c.lvl < CAP && c.xp >= xpNeed(c.lvl)) {
      c.xp -= xpNeed(c.lvl);
      c.lvl++;
      c.pts += 8;
      c.sp++;
      up = 1;
      if (c.lvl % 10 === 0) this.first(p, "lvl:" + c.lvl);
    }
    if (up) {
      this.recalc(p);
      p.hp = p.cs.hp;
      p.mp = p.cs.mp;
      p.dirtyV = 1;
      this.castSeen(p, { t: "lvl", p: p.id, l: c.lvl });
      this.self(p, "lvl", "xp", "pts", "sp", "offer");
      this.achv(p);
      this.board("lvl");
    }
  }
  reward(p, m, share, n, Z2) {
    const c = p.c, s2 = c.style, L2 = this.luckOf(p), dl = c.lvl - m.lv, k = dl > 5 ? Math.max(0.1, 1 - (dl - 5) * 0.15) : 1, bk = m.K.boss ? m.K.wb ? 60 : 9 : (m.K.xp || 1) * (m.elite ? 3 : 1);
    if (m.shade) this.sealGain(p, 1);
    if (this.rift && m.rf === this.rift.id) this.rift.by.set(c.id, (this.rift.by.get(c.id) || 0) + 1);
    this.sealGain(p, m.K.boss ? 25 : m.lv >= c.lvl - 2 ? 1 : 0.2);
    this.favour(p, m.K.boss ? 6 : 0.12);
    this.onKill(p, m);
    if (m.K.wb) this.first(p, "wb:" + m.K.n);
    if (m.K.boss && p.cs.b.extraloot) this.drop1(p, m.lv, 1);
    s2.kills++;
    s2.kinds[m.kind] = 1;
    if (n === 1) s2.solo++;
    else if (n === 2) s2.duo++;
    else s2.party++;
    if (this.isNight()) s2.night++;
    this.gain(p, mobXP(m.lv) * bk * share * k * (m.noLoot ? 0.3 : 1) * (m.shade ? 1.6 : 1), m.noLoot ? 0 : Math.round(mobCoin(m.lv) * (m.K.boss ? 12 : m.elite ? 4 : 1) * share * rnd(0.7, 1.3)));
    this.quest(p, "kill", m.kind, 1);
    if (n > 1) this.quest(p, "do", "pkill", 1);
    this.duty(p, "kill", 1);
    this.clanPt(p, m.K.boss ? 10 : 1);
    if (!m.noLoot && k > 0.15) {
      for (const [i, ch] of m.K.drop) if (Math.random() < ch * L2 * (m.elite ? 1.6 : 1) * (n > 1 ? 0.85 : 1)) this.give(p, i, 1);
    }
    if (!m.noLoot && Math.random() < (m.K.boss ? 0.8 : m.elite ? 0.35 : 0.012) * L2) this.drop1(p, m.lv, m.K.boss ? 1 : 0);
    this.achv(p);
  }
  drop1(p, lv, q) {
    const L2 = Object.keys(ITEMS6).filter((i) => {
      const t = ITEMS6[i];
      return t.slot && !t.cos && !t.uniq && t.lv <= lv + 2 && t.lv >= lv - 7 && t.r <= 1 + q + (Math.random() < 0.2 ? 1 : 0);
    });
    if (L2.length) this.give(p, pick(L2), 1);
  }
  chest(p, lv, n) {
    const L2 = [];
    if (p.cs.b.extraloot) n++;
    for (let i = 0; i < n; i++) {
      const r = Math.random() * this.luckOf(p);
      if (r > 0.55) this.drop1(p, lv, 1);
      else {
        const i2 = pick(["p_hp1", "p_hp2", "p_mp1", "h_mint", "o_iron", "o_silver", "m_core", "p_str", "p_def"]);
        this.give(p, i2, ri(1, 3));
      }
    }
    this.send(p, { t: "chest" });
  }
  give(p, i, n = 1, q) {
    const it = ITEMS6[i];
    if (!it) return false;
    const I = p.c.inv;
    if (it.slot) {
      if (I.length >= 90) {
        this.mailTo && this.mailTo(p.c.id, "\u0421\u043A\u043B\u0430\u0434", "\u0421\u0443\u043C\u043A\u0430 \u0431\u044B\u043B\u0430 \u043F\u043E\u043B\u043D\u0430", 0, { i, n: 1, u: 0 });
        return true;
      }
      I.push({ i, n: 1, u: 0, k: token().slice(0, 8) });
    } else {
      const e = I.find((x) => x.i === i);
      if (e) e.n += n;
      else I.push({ i, n });
    }
    if (!q) {
      this.send(p, { t: "loot", i, n });
      this.self(p, "inv");
    }
    this.quest(p, "get", i, 0);
    return true;
  }
  cnt(p, i) {
    const e = p.c.inv.find((x) => x.i === i && !ITEMS6[i].slot);
    return e ? e.n : p.c.inv.filter((x) => x.i === i).length;
  }
  take(p, i, n) {
    const I = p.c.inv;
    if (this.cnt(p, i) < n) return false;
    for (let k = I.length - 1; k >= 0 && n > 0; k--) if (I[k].i === i) {
      const q = Math.min(n, I[k].n);
      I[k].n -= q;
      n -= q;
      if (I[k].n <= 0) I.splice(k, 1);
    }
    return true;
  }
  // ---------- задания ----------
  quest(p, k, a2, n, set) {
    const c = p.c;
    let ch = 0;
    for (const id in c.q) {
      const Q2 = QUESTS2[id];
      if (!Q2) continue;
      Q2.goal.forEach((g, i) => {
        if (g[0] === k && g[1] === a2 && k !== "get") {
          const mx = g[2] || 1, o = c.q[id][i] || 0, v = set ? Math.max(o, n) : o + n;
          if (o < mx) {
            c.q[id][i] = Math.min(mx, v);
            ch = 1;
            this.send(p, { t: "qup", id });
          }
        } else if (k === "get" && g[0] === "get" && g[1] === a2) ch = 1;
      });
    }
    for (const d of c.dq || []) if (!d.done && d.k === k && d.a === a2) {
      d.v = set ? Math.max(d.v, n) : d.v + n;
      if (d.v >= d.t) {
        d.done = 1;
        d.v = d.t;
        this.gain(p, xpNeed(c.lvl) * 0.12, 15 + c.lvl * 8);
        this.give(p, "p_hp1", 2);
        this.send(p, { t: "sys", s: "\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E: " + d.n });
      }
      ch = 1;
    }
    if (ch) this.self(p, "q", "dq");
  }
  qReady(p, id) {
    const Q2 = QUESTS2[id], v = p.c.q[id];
    return Q2 && v && Q2.goal.every((g, i) => g[0] === "get" ? this.cnt(p, g[1]) >= g[2] : (v[i] || 0) >= (g[0] === "go" ? 1 : g[2] || 1));
  }
  m_qget(p, m) {
    const Q2 = QUESTS2[m.id], c = p.c;
    if (!Q2 || c.q[Q2.id] || c.qd[Q2.id] || Q2.lv > c.lvl || Q2.after && !c.qd[Q2.after]) return;
    if (Object.keys(c.q).length >= 15) return this.err(p, "\u041D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 15 \u0437\u0430\u0434\u0430\u043D\u0438\u0439 \u0441\u0440\u0430\u0437\u0443");
    c.q[Q2.id] = Q2.goal.map((g) => g[0] === "do" && (g[1] === "class" && c.cls || g[1] === "sub" && c.sub || g[1] === "friend" && c.fr.length || g[1] === "clan" && c.clan) ? 1 : g[0] === "do" && g[1] === "floor" ? Math.min(g[2], c.cnt.floor || 0) : 0);
    this.self(p, "q");
  }
  m_qdone(p, m) {
    const Q2 = QUESTS2[m.id], c = p.c;
    if (!this.qReady(p, m.id)) return;
    for (const g of Q2.goal) if (g[0] === "get") this.take(p, g[1], g[2]);
    delete c.q[Q2.id];
    c.qd[Q2.id] = 1;
    c.style.quests++;
    const qk = 1 + (p.cs.b.questk || 0);
    this.gain(p, Q2.xp * qk, Q2.c * qk);
    this.favour(p, 12);
    for (const i in Q2.it) this.give(p, i, Q2.it[i]);
    this.clanPt(p, 5);
    this.send(p, { t: "qdone", id: Q2.id });
    this.self(p, "q", "qd", "inv");
    this.achv(p);
  }
  m_qdrop(p, m) {
    delete p.c.q[m.id];
    this.self(p, "q");
  }
  m_talk(p, m) {
    if (NPCS[m.id]) this.quest(p, "talk", m.id, 1);
  }
  achv(p) {
    const c = p.c, s2 = { kills: c.style.kills, deaths: c.style.deaths, insts: c.cnt.insts || 0, soloInst: c.cnt.soloInst || 0, lvl: c.lvl, quests: c.style.quests, floor: c.cnt.floor || 0, pvpw: c.style.pvpw, gather: c.style.gather, coins: c.coins, wb: c.cnt.wb || 0, fr: c.fr.length, walk: c.style.walk, uniq: c.cls && CLASSES2[c.cls].u };
    for (const [id, n, d, f] of ACH) if (!c.ach.includes(id) && f(s2)) {
      c.ach.push(id);
      this.send(p, { t: "ach", id, n, d });
      this.self(p, "ach");
    }
  }
  m_title(p, m) {
    if (m.id && !p.c.ach.includes(m.id)) return;
    p.c.title = m.id || null;
    p.ver++;
    this.self(p, "title");
  }
  // ---------- герой: очки, навыки, классы ----------
  m_stats(p, m) {
    const c = p.c;
    let n = 0;
    for (const k of STATS2) {
      const v = m.a && m.a[k];
      if (v === void 0) continue;
      if (!Number.isInteger(v) || v < 0) return;
      n += v;
    }
    if (!n || n > c.pts) return;
    for (const k of STATS2) c.stats[k] += m.a[k] || 0;
    c.pts -= n;
    this.recalc(p);
    this.self(p, "stats", "pts");
    p.dirtyV = 1;
  }
  m_reset(p, m) {
    const c = p.c, cost = RESET_COST + c.lvl * 40;
    if (c.coins < cost) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
    c.coins -= cost;
    if (m.k === "sk") {
      let r = 0;
      for (const k in c.sk) r += c.sk[k].r - 1;
      c.sk = {};
      c.sp += r;
      c.tr = {};
    } else {
      let s2 = 0;
      for (const k of STATS2) {
        s2 += c.stats[k];
        c.stats[k] = 0;
      }
      c.pts += s2;
    }
    this.recalc(p);
    this.self(p, "stats", "pts", "sk", "sp", "tr", "coins");
  }
  m_rank(p, m) {
    const c = p.c, s2 = SKILLS4[m.s];
    if (!s2 || c.sp < 1 || s2.lv > c.lvl) return;
    const k = c.sk[m.s] || { r: 1, v: 0 };
    if (k.r >= 5) return;
    k.r++;
    c.sk[m.s] = k;
    c.sp--;
    this.self(p, "sk", "sp");
  }
  m_var(p, m) {
    const c = p.c, s2 = SKILLS4[m.s], k = c.sk[m.s];
    if (!s2 || !k || k.r < 3 || ![0, 1, 2].includes(m.v) || m.v && !s2.v[m.v - 1]) return;
    if (!skillKnown(c, m.s) && s2.w === "class") return;
    k.v = m.v;
    this.self(p, "sk");
  }
  m_class(p, m) {
    const c = p.c;
    if (c.cls || c.lvl < 10 || !(c.offer || (c.offer = offerClasses(c))).includes(m.id)) return;
    c.cls = m.id;
    this.recalc(p);
    this.first(p, "cls:" + m.id);
    this.quest(p, "do", "class", 1);
    this.self(p, "cls", "offer");
    this.achv(p);
    if (CLASSES2[m.id].u) this.all({ t: "sys", s: `${c.n} \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u0430\u0441\u0441 \xAB${CLASSES2[m.id].n}\xBB!` });
  }
  m_sub(p, m) {
    const c = p.c;
    if (c.sub || c.lvl < 20 || !c.cls || !SUBS2[m.id]) return;
    c.sub = m.id;
    this.recalc(p);
    this.quest(p, "do", "sub", 1);
    this.self(p, "sub");
  }
  // школа безоружного боя: путь, зверь, стихия, мантра и своё комбо
  m_fs(p, m) {
    const c = p.c, k = m.k;
    if (this.now - (p.combat || -99) < 5) return this.err(p, "\u041D\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F");
    c.fs = c.fs || {};
    if (k === "c") {
      const n = comboSlots(c.lvl);
      c.fs.c = (Array.isArray(m.v) ? m.v : []).filter((id) => COMBO_OK.includes(id) && SKILLS4[id].lv <= c.lvl).slice(0, n);
      return this.self(p, "fs");
    }
    if (!pickOk(c, k, m.v) || c.fs[k] === m.v) return;
    if (c.fs[k] && k !== "m") {
      if (c.coins < 200) return this.err(p, "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u044B\u0431\u043E\u0440 \u0441\u0442\u043E\u0438\u0442 2 \u0441\u0435\u0440\u0435\u0431\u0440\u0430");
      c.coins -= 200;
    }
    c.fs[k] = m.v;
    this.recalc(p);
    p.dirtyV = 1;
    this.self(p, "fs", "coins");
  }
  m_fxc(p, m) {
    const L2 = p.c.look;
    if (HEX2.test(m.c || "")) L2.fx = m.c;
    else delete L2.fx;
    p.ver++;
    this.self(p, "look");
  }
  m_prefs(p, m) {
    const s2 = JSON.stringify(m.o || {});
    if (s2.length > 4e3) return;
    const h = p.c.prefs.hide;
    p.c.prefs = JSON.parse(s2);
    {
      const q = p.c.prefs.hide;
      if (q !== void 0 && (typeof q === "string" ? q.length > 80 || !/^[a-z,]*$/.test(q) : typeof q !== "number")) p.c.prefs.hide = 0;
    }
    if (h !== p.c.prefs.hide) p.ver++;
    this.db.touch(p.c);
  }
  m_look(p, m) {
    const c = p.c, L2 = cleanLook(m.look), cost = 200;
    if (c.coins < cost) return this.err(p, "\u0421\u043C\u0435\u043D\u0430 \u0432\u043D\u0435\u0448\u043D\u043E\u0441\u0442\u0438 \u0441\u0442\u043E\u0438\u0442 " + coins(cost));
    c.coins -= cost;
    const o = c.look;
    if (!m.full) {
      L2.b = o.b;
    }
    c.look = L2;
    p.ver++;
    this.self(p, "look", "coins");
  }
  // ---------- вещи ----------
  m_wear(p, m) {
    const c = p.c, k = c.inv.findIndex((e2) => e2.k === m.k);
    if (k < 0) return;
    const e = c.inv[k], it = ITEMS6[e.i], w = canWear(c, e.i);
    if (w) return this.err(p, w);
    c.inv.splice(k, 1);
    if (c.eq[it.slot]) {
      const o = c.eq[it.slot];
      o.k = o.k || token().slice(0, 8);
      o.n = 1;
      c.inv.push(o);
    }
    c.eq[it.slot] = e;
    if (!e.k) e.k = token().slice(0, 8);
    this.recalc(p);
    p.dirtyV = 1;
    this.self(p, "inv", "eq");
  }
  m_off(p, m) {
    const c = p.c, e = c.eq[m.s];
    if (!e) return;
    e.k = e.k || token().slice(0, 8);
    e.n = 1;
    c.inv.push(e);
    delete c.eq[m.s];
    this.recalc(p);
    p.dirtyV = 1;
    this.self(p, "inv", "eq");
  }
  m_use(p, m) {
    const it = ITEMS6[m.i];
    if (!it || !it.use || p.dead || this.cnt(p, m.i) < 1) return;
    if ((it.lv || 1) > p.c.lvl) return this.err(p, "\u041D\u0443\u0436\u0435\u043D " + it.lv + " \u0443\u0440\u043E\u0432\u0435\u043D\u044C");
    const u = it.use, now = this.now;
    if (u.hp || u.mp) {
      if ((p.potT || 0) > now) return this.err(p, "\u0415\u0449\u0451 \u043D\u0435 \u043E\u0442\u0434\u044B\u0448\u0430\u043B\u0438\u0441\u044C");
      p.potT = now + 12;
    }
    if (u.home) {
      if (now - (p.combat || 0) < 6) return this.err(p, "\u041D\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F");
      this.take(p, m.i, 1);
      this.self(p, "inv");
      if (p.zone.type === "inst") this.leaveInst(p, 1);
      return this.toZone(p, this.hub);
    }
    this.take(p, m.i, 1);
    p.c.style.pots++;
    const k = p.cs.heal + (p.cs.b.potk || 0);
    const PL = p.cs.b.potparty ? this.pals(p, 16) : [p];
    if (u.hp) for (const q of PL) this.heal(q, p, q.cs.hp * u.hp * k, 1);
    if (u.bf) for (const q of PL) this.buff(q, u.bf, u.t * (p.cs.b.potk ? 2 : 1), "dish_" + m.i);
    if (u.mp) p.mp = Math.min(p.cs.mp, p.mp + p.cs.mp * u.mp);
    if (u.clim) {
      p.ef.clim = { end: now + u.clim };
      p.cl = 0;
      this.send(p, { t: "buff", id: m.i, d: u.clim, b: {} });
    }
    if (u.buff) {
      if (u.buff === "hp") {
        p.ef.hpb = { v: u.v, end: now + u.t };
        this.recalc(p);
      } else if (u.buff === "spd" || u.buff === "def" || u.buff === "dmg") {
        this.buff(p, { [u.buff]: u.v }, u.t, m.i);
      } else p.ef[u.buff] = { v: u.v, end: now + u.t * (p.cs.b.potk ? 2 : 1) };
      this.send(p, { t: "buff", id: m.i, d: u.t, b: { [u.buff]: u.v } });
    }
    p.dirtyV = 1;
    this.castSeen(p, { t: "fxp", p: p.id, k: "drink" });
    this.self(p, "inv");
  }
  price(p, i) {
    return Math.max(1, Math.round(ITEMS6[i].c * p.cs.price));
  }
  sellP(p, e) {
    const it = ITEMS6[e.i];
    return Math.max(1, Math.round((it.s ?? it.c * 0.32) * (1 + (e.u || 0) * 0.15) * (2 - p.cs.price)));
  }
  m_buy(p, m) {
    const S3 = SHOPS2[m.s], n = clamp(m.n | 0 || 1, 1, 99);
    if (!S3 || !S3.sell.includes(m.i) || S3.lv > p.c.lvl) return;
    const it = ITEMS6[m.i], q = it.slot ? 1 : n, c = this.price(p, m.i) * q;
    if (p.c.coins < c) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442");
    if (p.c.inv.length >= 90) return this.err(p, "\u0421\u0443\u043C\u043A\u0430 \u043F\u043E\u043B\u043D\u0430");
    p.c.coins -= c;
    this.give(p, m.i, q);
    this.self(p, "coins", "inv");
  }
  m_sell(p, m) {
    const c = p.c, k = c.inv.findIndex((e2) => m.k ? e2.k === m.k : e2.i === m.i);
    if (k < 0) return;
    const e = c.inv[k], n = clamp(m.n | 0 || 1, 1, e.n || 1), g = this.sellP(p, e) * n;
    if (e.n > n) e.n -= n;
    else c.inv.splice(k, 1);
    c.coins += g;
    this.send(p, { t: "loot", c: g });
    this.self(p, "coins", "inv");
    this.achv(p);
  }
  m_up(p, m) {
    const c = p.c, e = Object.values(c.eq).find((x) => x.k === m.k || m.sl && c.eq[m.sl] === x) || c.inv.find((x) => x.k === m.k);
    if (!e) return;
    const it = ITEMS6[e.i], l = e.u || 0;
    if (it.cos || l >= 10) return;
    const q = upCost(it, l);
    if (c.coins < q.c || this.cnt(p, q.ore) < q.n) return this.err(p, "\u041D\u0443\u0436\u043D\u043E: " + coins(q.c) + " \u0438 " + ITEMS6[q.ore].n.toLowerCase() + " \xD7" + q.n);
    c.coins -= q.c;
    this.take(p, q.ore, q.n);
    const ok = Math.random() < upChance(l) + p.cs.luck * 0.3;
    if (ok) {
      e.u = l + 1;
      this.quest(p, "do", "up", 1);
      if (e.u >= 5) this.quest(p, "do", "up5", 1);
      if (e.u >= 8) this.all({ t: "sys", s: `${c.n} \u0437\u0430\u043A\u0430\u043B\u044F\u0435\u0442 \xAB${it.n}\xBB \u0434\u043E +${e.u}!` });
    }
    this.recalc(p);
    this.send(p, { t: "up", ok, u: e.u || 0 });
    this.self(p, "inv", "eq", "coins");
  }
  m_craft(p, m) {
    const R = RECIPES.find((r) => r.id === m.id && r.by === m.by && (r.k || "") === (m.k || "")), n = clamp(m.n | 0 || 1, 1, 10);
    if (!R || R.lv > p.c.lvl) return;
    for (const i in R.need) if (this.cnt(p, i) < R.need[i] * n) return this.err(p, "\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442: " + ITEMS6[i].n.toLowerCase());
    for (const i in R.need) this.take(p, i, R.need[i] * n);
    if (ITEMS6[R.id].slot) for (let i = 0; i < n; i++) this.give(p, R.id, 1);
    else this.give(p, R.id, R.n * n);
    this.addXP(p, 20 + R.lv * 12 * n);
    this.quest(p, "do", "craft", n);
    this.duty(p, "craft", n);
    this.self(p, "inv", "xp");
  }
  m_node(p, m) {
    const Z2 = p.zone, n = Z2.nodes.get(m.id);
    if (!n || n.up > this.now || p.dead || Math.hypot(n.x - p.x, n.z - p.z) > 4.5) return;
    n.up = this.now + rnd(60, 120);
    this.temper(p, "hand", 1);
    const it = ITEMS6[n.it], q = 1 + (Math.random() < 0.3 + p.cs.luck + Math.min(0.8, p.cs.b.gath || 0) ? 1 : 0);
    this.give(p, n.it, q);
    p.c.style.gather++;
    this.addXP(p, 6 + it.c);
    this.self(p, "xp");
    this.quest(p, "do", "gather", 1);
    this.duty(p, "gather", 1);
    this.clanPt(p, 1);
    Z2.cast({ t: "node", id: n.id, up: 0 });
    this.achv(p);
    setTimeout(() => {
      let g = 0, X, Q2;
      do {
        const a2 = rnd(6.28), r = Math.sqrt(Math.random()) * n.r;
        X = n.ax + Math.cos(a2) * r;
        Q2 = n.az + Math.sin(a2) * r;
      } while (!freeAt(Z2.world, X, Q2) && ++g < 40);
      n.x = +X.toFixed(1);
      n.z = +Q2.toFixed(1);
      n.up = 0;
      Z2.cast({ t: "node", id: n.id, up: 1, it: n.it, x: n.x, z: n.z });
    }, (n.up - this.now) * 1e3);
  }
  m_emote(p, m) {
    if (!EMOTES.some((e) => e[0] === m.e)) return;
    this.castSeen(p, { t: "emote", p: p.id, e: m.e });
  }
  // ---------- инстансы ----------
  m_inst(p, m) {
    const I = INST3[m.id];
    if (!I || p.dead) return;
    if (p.zone.type === "inst") return;
    if (p.c.lvl < I.lv - 2) return this.err(p, "\u041D\u0443\u0436\u0435\u043D \u0445\u043E\u0442\u044F \u0431\u044B " + (I.lv - 2) + " \u0443\u0440\u043E\u0432\u0435\u043D\u044C");
    if (p.party && p.party.lead !== p) return this.err(p, "\u0418\u043D\u0441\u0442\u0430\u043D\u0441 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0430\u0432\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u044B");
    if (I.need && this.cnt(p, I.need) < 1) return this.err(p, "\u0414\u0432\u0435\u0440\u044C \u0437\u0430\u043F\u0435\u0440\u0442\u0430. \u041D\u0443\u0436\u043D\u043E: " + ITEMS6[I.need].n);
    const L2 = p.party ? p.party.L : [p], hard = m.hard && p.c.lvl >= I.lv + 2 ? 1 : 0, Z2 = new Zone(this, "i" + this.nid(), I.world, { type: "inst", I, iid: m.id, hard, lv: hard ? Math.max(I.to, p.c.lvl) : clamp(p.c.lvl, I.lv, I.to), base: clamp(p.c.lvl, I.lv, 40), who: new Set(L2.map((q) => q.c.id)) });
    if (I.need) {
      this.take(p, I.need, 1);
      this.self(p, "inv");
    }
    this.zones.set(Z2.id, Z2);
    this.ret(p);
    this.toZone(p, Z2);
    for (const q of L2) if (q !== p) {
      q.instInv = Z2.id;
      this.send(q, { t: "instask", id: m.id, by: p.c.n, hard });
    }
  }
  m_instyes(p) {
    const Z2 = this.zones.get(p.instInv);
    p.instInv = 0;
    if (!Z2 || p.zone.type === "inst" || p.dead) return;
    if (p.c.lvl < Z2.I.lv - 3) return this.err(p, "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C");
    this.ret(p);
    this.toZone(p, Z2);
  }
  ret(p) {
    p.back = [p.zone.id, p.x, p.z];
  }
  leaveInst(p, q) {
    if (!p.zone || p.zone.type !== "inst") return;
    if (p.dead) {
      p.dead = false;
      p.hp = Math.round(p.cs.hp * 0.5);
    }
    if (q) return;
    const b = p.back || ["n_market", 0, 26];
    this.toZone(p, this.zones.get(b[0]) || this.hub, [b[1], b[2]]);
  }
  closeZone(Z2) {
    if (Z2.type === "inst" && !Z2.players.size) this.zones.delete(Z2.id);
  }
  board(k) {
    this.bdT = this.bdT || {};
    if (this.bdT[k] > this.now) return;
    this.bdT[k] = this.now + 20;
    for (const p of this.byChar.values()) this.rank(p.c);
  }
  rank(c) {
    const B2 = this.db.meta.boards, put = (k, v) => {
      const L2 = (B2[k] = B2[k] || []).filter((q) => q[0] !== c.id);
      if (v > 0) L2.push([c.id, c.n, v, c.cls || ""]);
      L2.sort((a2, b) => b[2] - a2[2]);
      B2[k] = L2.slice(0, 50);
    };
    put("lvl", c.lvl * 1e6 + c.xp);
    put("tower", c.cnt.floor || 0);
    put("duel", c.style.pvpw);
    put("insts", c.cnt.insts || 0);
    this.db.touchM();
  }
  m_boards(p) {
    this.rank(p.c);
    this.send(p, { t: "boards", b: this.db.meta.boards, clans: Object.values(this.db.meta.clans).sort((a2, b) => b.lvl - a2.lvl || b.pt - a2.pt).slice(0, 30).map((k) => [k.id, k.n, k.tag, k.lvl, k.m.length, k.col, k.em, k.wins || 0]) });
  }
};
var ALLSP = [...SPAWNS, ...Object.values(LANDS).flatMap((l) => l.spawns)];
var HEX2 = /^#[0-9a-f]{6}$/i;
function cleanLook(L2) {
  L2 = L2 || {};
  const o = {};
  for (const k of ["b", "h", "t", "p", "s", "o", "x", "gl", "br", "sc", "vo", "st", "cp", "pd", "bt", "nk", "ht", "fa", "er", "ep", "mk", "bl"]) if (L2[k] !== void 0) o[k] = clamp(Number(L2[k]) || 0, -9, 99);
  for (const [k, a2, b] of [["hd", 0.9, 1.14], ["sw", 0.88, 1.14], ["mu", 0.86, 1.24], ["wa", 0.88, 1.12], ["bs", 0.75, 1.3]]) if (L2[k] !== void 0 && +L2[k] !== 1) o[k] = clamp(Number(L2[k]) || 1, a2, b);
  for (const k of ["hc", "h2", "hg", "hs", "ec", "e3", "e2", "sk", "tc", "pc", "cc", "oc", "xc", "o2", "lp", "es", "mc", "cpc", "cpd", "pdc", "pdd", "btc", "btd", "nkc", "nkd", "htc", "htd", "fac", "fad", "fx"]) if (HEX2.test(L2[k] || "")) o[k] = L2[k];
  o.H = clamp(Number(L2.H) || 1, 0.88, 1.12);
  o.F = clamp(Number(L2.F) || 0, 0, 1);
  return o;
}
Object.assign(Server.prototype, social_default, paths_default, systems_default, serverFight, school, serverDung);

// server/beacon.js
var pub = (S3, port) => ({ a: "arkanum", v: NETV, id: S3.db.meta.id, n: S3.o.name, p: port, on: S3.byChar.size, m: S3.o.max, g: S3.o.guests ? 1 : 0, u: S3.o.ver || S3.info().upd });
var priv = (a2) => /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(a2);
var casts = (os2) => {
  const L2 = [];
  for (const A3 of Object.values(os2.networkInterfaces())) for (const a2 of A3) if (a2.family === "IPv4" && !a2.internal && priv(a2.address)) {
    const i = a2.address.split(".").map(Number), m = a2.netmask.split(".").map(Number);
    L2.push(i.map((q, k) => q & m[k] | ~m[k] & 255).join("."));
  }
  return [...new Set(L2)];
};
function beacon(S3, port, dgram2, os2) {
  const say = () => Buffer.from(JSON.stringify(pub(S3, port)));
  let s2 = null, off2 = false;
  const ear = () => {
    if (off2) return;
    s2 = dgram2.createSocket({ type: "udp4", reuseAddr: true });
    s2.on("error", () => {
      try {
        s2.close();
      } catch (e) {
      }
      s2 = null;
      if (!off2) setTimeout(ear, 5e3).unref();
    });
    s2.on("message", (d, r) => {
      if (d.length < 200 && priv(r.address) || r.address === "127.0.0.1") {
        const t = d.toString();
        if (t.includes('"a":"arkanum"') && t.includes('"q":1')) out.send(say(), r.port, r.address, () => {
        });
      }
    });
    s2.bind(UDP);
  };
  const out = dgram2.createSocket({ type: "udp4" });
  out.on("error", () => {
  });
  out.bind(0, () => {
    try {
      out.setBroadcast(true);
    } catch (e) {
    }
  });
  ear();
  const T = setInterval(() => {
    const b = say();
    for (const a2 of casts(os2)) out.send(b, UDP, a2, () => {
    });
  }, 1500);
  return () => {
    off2 = true;
    clearInterval(T);
    try {
      s2 && s2.close();
    } catch (e) {
    }
    const b = Buffer.from(JSON.stringify(Object.assign(pub(S3, port), { x: 1 })));
    for (const a2 of casts(os2)) try {
      out.send(b, UDP, a2, () => {
      });
    } catch (e) {
    }
    setTimeout(() => {
      try {
        out.close();
      } catch (e) {
      }
    }, 200).unref();
  };
}

// server/main.js
var a = process.argv.slice(2);
var opt = (k, d) => {
  const i = a.indexOf("--" + k);
  return i >= 0 ? a[i + 1] : process.env["ARK_" + k.toUpperCase()] || d;
};
var s = new Server({ port: +opt("port", 7777), dir: opt("dir", "./arkanum-data"), name: opt("name", "\u0410\u0440\u043A\u0430\u043D\u0443\u043C"), max: +opt("max", 200), www: opt("www", ""), store: opt("store", ""), lan: +opt("lan", 0), guests: +opt("guests", 0) });
var mute = () => {
};
s.start().then(() => {
  if (+opt("beacon", 1)) try {
    mute = beacon(s, s.o.port, import_dgram.default, import_os.default);
  } catch (e) {
  }
  if (process.send) process.send({ t: "up", port: s.o.port, admin: s.db.meta.admin, id: s.db.meta.id });
}).catch((e) => {
  console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C: " + e.message);
  if (process.send) process.send({ t: "fail", e: e.message });
  process.exit(1);
});
var off = false;
var end = () => {
  if (off) return;
  off = true;
  mute();
  s.stop().finally(() => process.exit(0));
  setTimeout(() => process.exit(0), 3e3);
};
process.on("SIGINT", end);
process.on("SIGTERM", end);
process.on("message", (m) => {
  if (m === "stop") end();
  else if (m && m.t === "guests") s.o.guests = m.v ? 1 : 0;
  else if (m && m.t === "name") s.o.name = m.v;
  else if (m && m.t === "info") process.send(Object.assign({ t: "info" }, s.info()));
});
process.on("uncaughtException", (e) => {
  console.error("\u0441\u0431\u043E\u0439", e.stack);
});
if (process.send) process.on("disconnect", end);
