(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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

  // node_modules/webextension-polyfill/dist/browser-polyfill.js
  var require_browser_polyfill = __commonJS({
    "node_modules/webextension-polyfill/dist/browser-polyfill.js"(exports, module) {
      (function(global, factory) {
        if (typeof define === "function" && define.amd) {
          define("webextension-polyfill", ["module"], factory);
        } else if (typeof exports !== "undefined") {
          factory(module);
        } else {
          var mod = {
            exports: {}
          };
          factory(mod);
          global.browser = mod.exports;
        }
      })(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : exports, function(module2) {
        "use strict";
        if (!(globalThis.chrome && globalThis.chrome.runtime && globalThis.chrome.runtime.id)) {
          throw new Error("This script should only be loaded in a browser extension.");
        }
        if (!(globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id)) {
          const CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE = "The message port closed before a response was received.";
          const wrapAPIs = (extensionAPIs) => {
            const apiMetadata = {
              "alarms": {
                "clear": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "clearAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "get": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "bookmarks": {
                "create": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getChildren": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getRecent": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getSubTree": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTree": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "move": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeTree": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "browserAction": {
                "disable": {
                  "minArgs": 0,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "enable": {
                  "minArgs": 0,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "getBadgeBackgroundColor": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getBadgeText": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getPopup": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTitle": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "openPopup": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "setBadgeBackgroundColor": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setBadgeText": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setIcon": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "setPopup": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setTitle": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "browsingData": {
                "remove": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "removeCache": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeCookies": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeDownloads": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeFormData": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeHistory": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeLocalStorage": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removePasswords": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removePluginData": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "settings": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "commands": {
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "contextMenus": {
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "cookies": {
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAllCookieStores": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "set": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "devtools": {
                "inspectedWindow": {
                  "eval": {
                    "minArgs": 1,
                    "maxArgs": 2,
                    "singleCallbackArg": false
                  }
                },
                "panels": {
                  "create": {
                    "minArgs": 3,
                    "maxArgs": 3,
                    "singleCallbackArg": true
                  },
                  "elements": {
                    "createSidebarPane": {
                      "minArgs": 1,
                      "maxArgs": 1
                    }
                  }
                }
              },
              "downloads": {
                "cancel": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "download": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "erase": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getFileIcon": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "open": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "pause": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeFile": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "resume": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "show": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "extension": {
                "isAllowedFileSchemeAccess": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "isAllowedIncognitoAccess": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "history": {
                "addUrl": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "deleteAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "deleteRange": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "deleteUrl": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getVisits": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "i18n": {
                "detectLanguage": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAcceptLanguages": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "identity": {
                "launchWebAuthFlow": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "idle": {
                "queryState": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "management": {
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getSelf": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "setEnabled": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "uninstallSelf": {
                  "minArgs": 0,
                  "maxArgs": 1
                }
              },
              "notifications": {
                "clear": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "create": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getPermissionLevel": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "pageAction": {
                "getPopup": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTitle": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "hide": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setIcon": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "setPopup": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setTitle": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "show": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "permissions": {
                "contains": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "request": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "runtime": {
                "getBackgroundPage": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getPlatformInfo": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "openOptionsPage": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "requestUpdateCheck": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "sendMessage": {
                  "minArgs": 1,
                  "maxArgs": 3
                },
                "sendNativeMessage": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "setUninstallURL": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "sessions": {
                "getDevices": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getRecentlyClosed": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "restore": {
                  "minArgs": 0,
                  "maxArgs": 1
                }
              },
              "storage": {
                "local": {
                  "clear": {
                    "minArgs": 0,
                    "maxArgs": 0
                  },
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "remove": {
                    "minArgs": 1,
                    "maxArgs": 1
                  },
                  "set": {
                    "minArgs": 1,
                    "maxArgs": 1
                  }
                },
                "managed": {
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  }
                },
                "sync": {
                  "clear": {
                    "minArgs": 0,
                    "maxArgs": 0
                  },
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "remove": {
                    "minArgs": 1,
                    "maxArgs": 1
                  },
                  "set": {
                    "minArgs": 1,
                    "maxArgs": 1
                  }
                }
              },
              "tabs": {
                "captureVisibleTab": {
                  "minArgs": 0,
                  "maxArgs": 2
                },
                "create": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "detectLanguage": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "discard": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "duplicate": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "executeScript": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getCurrent": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getZoom": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getZoomSettings": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "goBack": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "goForward": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "highlight": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "insertCSS": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "move": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "query": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "reload": {
                  "minArgs": 0,
                  "maxArgs": 2
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeCSS": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "sendMessage": {
                  "minArgs": 2,
                  "maxArgs": 3
                },
                "setZoom": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "setZoomSettings": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "update": {
                  "minArgs": 1,
                  "maxArgs": 2
                }
              },
              "topSites": {
                "get": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "webNavigation": {
                "getAllFrames": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getFrame": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "webRequest": {
                "handlerBehaviorChanged": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "windows": {
                "create": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getCurrent": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getLastFocused": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              }
            };
            if (Object.keys(apiMetadata).length === 0) {
              throw new Error("api-metadata.json has not been included in browser-polyfill");
            }
            class DefaultWeakMap extends WeakMap {
              constructor(createItem, items = void 0) {
                super(items);
                this.createItem = createItem;
              }
              get(key) {
                if (!this.has(key)) {
                  this.set(key, this.createItem(key));
                }
                return super.get(key);
              }
            }
            const isThenable = (value) => {
              return value && typeof value === "object" && typeof value.then === "function";
            };
            const makeCallback = (promise, metadata) => {
              return (...callbackArgs) => {
                if (extensionAPIs.runtime.lastError) {
                  promise.reject(new Error(extensionAPIs.runtime.lastError.message));
                } else if (metadata.singleCallbackArg || callbackArgs.length <= 1 && metadata.singleCallbackArg !== false) {
                  promise.resolve(callbackArgs[0]);
                } else {
                  promise.resolve(callbackArgs);
                }
              };
            };
            const pluralizeArguments = (numArgs) => numArgs == 1 ? "argument" : "arguments";
            const wrapAsyncFunction = (name, metadata) => {
              return function asyncFunctionWrapper(target, ...args) {
                if (args.length < metadata.minArgs) {
                  throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
                }
                if (args.length > metadata.maxArgs) {
                  throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
                }
                return new Promise((resolve, reject) => {
                  if (metadata.fallbackToNoCallback) {
                    try {
                      target[name](...args, makeCallback({
                        resolve,
                        reject
                      }, metadata));
                    } catch (cbError) {
                      console.warn(`${name} API method doesn't seem to support the callback parameter, falling back to call it without a callback: `, cbError);
                      target[name](...args);
                      metadata.fallbackToNoCallback = false;
                      metadata.noCallback = true;
                      resolve();
                    }
                  } else if (metadata.noCallback) {
                    target[name](...args);
                    resolve();
                  } else {
                    target[name](...args, makeCallback({
                      resolve,
                      reject
                    }, metadata));
                  }
                });
              };
            };
            const wrapMethod = (target, method, wrapper) => {
              return new Proxy(method, {
                apply(targetMethod, thisObj, args) {
                  return wrapper.call(thisObj, target, ...args);
                }
              });
            };
            let hasOwnProperty = Function.call.bind(Object.prototype.hasOwnProperty);
            const wrapObject = (target, wrappers = {}, metadata = {}) => {
              let cache = /* @__PURE__ */ Object.create(null);
              let handlers = {
                has(proxyTarget2, prop) {
                  return prop in target || prop in cache;
                },
                get(proxyTarget2, prop, receiver) {
                  if (prop in cache) {
                    return cache[prop];
                  }
                  if (!(prop in target)) {
                    return void 0;
                  }
                  let value = target[prop];
                  if (typeof value === "function") {
                    if (typeof wrappers[prop] === "function") {
                      value = wrapMethod(target, target[prop], wrappers[prop]);
                    } else if (hasOwnProperty(metadata, prop)) {
                      let wrapper = wrapAsyncFunction(prop, metadata[prop]);
                      value = wrapMethod(target, target[prop], wrapper);
                    } else {
                      value = value.bind(target);
                    }
                  } else if (typeof value === "object" && value !== null && (hasOwnProperty(wrappers, prop) || hasOwnProperty(metadata, prop))) {
                    value = wrapObject(value, wrappers[prop], metadata[prop]);
                  } else if (hasOwnProperty(metadata, "*")) {
                    value = wrapObject(value, wrappers[prop], metadata["*"]);
                  } else {
                    Object.defineProperty(cache, prop, {
                      configurable: true,
                      enumerable: true,
                      get() {
                        return target[prop];
                      },
                      set(value2) {
                        target[prop] = value2;
                      }
                    });
                    return value;
                  }
                  cache[prop] = value;
                  return value;
                },
                set(proxyTarget2, prop, value, receiver) {
                  if (prop in cache) {
                    cache[prop] = value;
                  } else {
                    target[prop] = value;
                  }
                  return true;
                },
                defineProperty(proxyTarget2, prop, desc) {
                  return Reflect.defineProperty(cache, prop, desc);
                },
                deleteProperty(proxyTarget2, prop) {
                  return Reflect.deleteProperty(cache, prop);
                }
              };
              let proxyTarget = Object.create(target);
              return new Proxy(proxyTarget, handlers);
            };
            const wrapEvent = (wrapperMap) => ({
              addListener(target, listener, ...args) {
                target.addListener(wrapperMap.get(listener), ...args);
              },
              hasListener(target, listener) {
                return target.hasListener(wrapperMap.get(listener));
              },
              removeListener(target, listener) {
                target.removeListener(wrapperMap.get(listener));
              }
            });
            const onRequestFinishedWrappers = new DefaultWeakMap((listener) => {
              if (typeof listener !== "function") {
                return listener;
              }
              return function onRequestFinished(req) {
                const wrappedReq = wrapObject(req, {}, {
                  getContent: {
                    minArgs: 0,
                    maxArgs: 0
                  }
                });
                listener(wrappedReq);
              };
            });
            const onMessageWrappers = new DefaultWeakMap((listener) => {
              if (typeof listener !== "function") {
                return listener;
              }
              return function onMessage(message, sender, sendResponse) {
                let didCallSendResponse = false;
                let wrappedSendResponse;
                let sendResponsePromise = new Promise((resolve) => {
                  wrappedSendResponse = function(response) {
                    didCallSendResponse = true;
                    resolve(response);
                  };
                });
                let result;
                try {
                  result = listener(message, sender, wrappedSendResponse);
                } catch (err) {
                  result = Promise.reject(err);
                }
                const isResultThenable = result !== true && isThenable(result);
                if (result !== true && !isResultThenable && !didCallSendResponse) {
                  return false;
                }
                const sendPromisedResult = (promise) => {
                  promise.then((msg) => {
                    sendResponse(msg);
                  }, (error) => {
                    let message2;
                    if (error && (error instanceof Error || typeof error.message === "string")) {
                      message2 = error.message;
                    } else {
                      message2 = "An unexpected error occurred";
                    }
                    sendResponse({
                      __mozWebExtensionPolyfillReject__: true,
                      message: message2
                    });
                  }).catch((err) => {
                    console.error("Failed to send onMessage rejected reply", err);
                  });
                };
                if (isResultThenable) {
                  sendPromisedResult(result);
                } else {
                  sendPromisedResult(sendResponsePromise);
                }
                return true;
              };
            });
            const wrappedSendMessageCallback = ({
              reject,
              resolve
            }, reply) => {
              if (extensionAPIs.runtime.lastError) {
                if (extensionAPIs.runtime.lastError.message === CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE) {
                  resolve();
                } else {
                  reject(new Error(extensionAPIs.runtime.lastError.message));
                }
              } else if (reply && reply.__mozWebExtensionPolyfillReject__) {
                reject(new Error(reply.message));
              } else {
                resolve(reply);
              }
            };
            const wrappedSendMessage = (name, metadata, apiNamespaceObj, ...args) => {
              if (args.length < metadata.minArgs) {
                throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
              }
              if (args.length > metadata.maxArgs) {
                throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
              }
              return new Promise((resolve, reject) => {
                const wrappedCb = wrappedSendMessageCallback.bind(null, {
                  resolve,
                  reject
                });
                args.push(wrappedCb);
                apiNamespaceObj.sendMessage(...args);
              });
            };
            const staticWrappers = {
              devtools: {
                network: {
                  onRequestFinished: wrapEvent(onRequestFinishedWrappers)
                }
              },
              runtime: {
                onMessage: wrapEvent(onMessageWrappers),
                onMessageExternal: wrapEvent(onMessageWrappers),
                sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
                  minArgs: 1,
                  maxArgs: 3
                })
              },
              tabs: {
                sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
                  minArgs: 2,
                  maxArgs: 3
                })
              }
            };
            const settingMetadata = {
              clear: {
                minArgs: 1,
                maxArgs: 1
              },
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              set: {
                minArgs: 1,
                maxArgs: 1
              }
            };
            apiMetadata.privacy = {
              network: {
                "*": settingMetadata
              },
              services: {
                "*": settingMetadata
              },
              websites: {
                "*": settingMetadata
              }
            };
            return wrapObject(extensionAPIs, staticWrappers, apiMetadata);
          };
          module2.exports = wrapAPIs(chrome);
        } else {
          module2.exports = globalThis.browser;
        }
      });
    }
  });

  // src/shared/browser.js
  var import_webextension_polyfill = __toESM(require_browser_polyfill(), 1);
  var browser_default = import_webextension_polyfill.default;

  // src/shared/messaging.js
  async function send(type, payload = {}) {
    const response = await browser_default.runtime.sendMessage({ type, ...payload });
    if (!response) throw new Error("Sem resposta do background.");
    if (!response.ok) {
      const err = new Error(response.error?.message || "Erro desconhecido");
      err.code = response.error?.code;
      err.webUrl = response.error?.webUrl;
      throw err;
    }
    return response.data;
  }

  // src/shared/url.js
  function parseLooseUrl(value) {
    if (!value || typeof value !== "string") return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      return new URL(withScheme);
    } catch {
      return null;
    }
  }
  function isInjectableUrl(value) {
    let url;
    try {
      url = new URL(value);
    } catch {
      return false;
    }
    return url.protocol === "https:" || url.protocol === "http:";
  }

  // src/shared/generator.js
  var CHARSETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    digits: "0123456789",
    symbols: "!@#$%&*()-_=+[]{};:,.?/"
  };
  var AMBIGUOUS = /[Il1O0o|`'"]/g;
  var DEFAULT_OPTIONS = Object.freeze({
    length: 20,
    lower: true,
    upper: true,
    digits: true,
    symbols: true,
    avoidAmbiguous: true
  });
  function randomIndex(max) {
    const limit = Math.floor(4294967296 / max) * max;
    const buf = new Uint32Array(1);
    for (; ; ) {
      globalThis.crypto.getRandomValues(buf);
      if (buf[0] < limit) return buf[0] % max;
    }
  }
  function generatePassword(options = {}) {
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const length = Math.min(128, Math.max(4, Math.round(Number(opts.length) || DEFAULT_OPTIONS.length)));
    const sets = Object.keys(CHARSETS).filter((key) => opts[key]).map((key) => opts.avoidAmbiguous ? CHARSETS[key].replace(AMBIGUOUS, "") : CHARSETS[key]);
    if (!sets.length) throw new Error("Selecione pelo menos um tipo de caractere.");
    const all = sets.join("");
    const chars = sets.map((set) => set[randomIndex(set.length)]);
    while (chars.length < length) chars.push(all[randomIndex(all.length)]);
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomIndex(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.slice(0, length).join("");
  }
  function estimateBits(password) {
    if (!password) return 0;
    let pool = 0;
    if (/[a-z]/.test(password)) pool += 26;
    if (/[A-Z]/.test(password)) pool += 26;
    if (/\d/.test(password)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(password)) pool += 33;
    const unique = new Set(password).size;
    const effectiveLength = Math.min(password.length, unique * 2);
    return Math.round(effectiveLength * Math.log2(pool || 1));
  }
  function strengthLabel(bits) {
    if (bits < 40) return { level: 0, text: "Fraca" };
    if (bits < 60) return { level: 1, text: "Razoável" };
    if (bits < 80) return { level: 2, text: "Boa" };
    return { level: 3, text: "Forte" };
  }

  // src/shared/icons.js
  var PATHS = {
    plus: "M12 5v14M5 12h14",
    lock: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
    settings: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
    back: "M15 18l-6-6 6-6",
    edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
    copy: "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    key: "M15.5 7.5L19 4m2-2l-2 2 3 3-3.5 3.5-3-3M11.4 11.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8z",
    fileKey: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M10 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM11.5 14.5L15 11M13.7 12.3l1.3 1.3",
    eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    eyeOff: "M17.9 17.9A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.2 3.2M1 1l22 22",
    refresh: "M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15",
    fill: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3",
    folder: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35",
    chevron: "M9 18l6-6-6-6",
    inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
    external: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"
  };
  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", PATHS[name] || "");
    svg.append(path);
    return svg;
  }
  function setIcon(button, name) {
    button.replaceChildren(icon(name));
  }

  // src/shared/clipboard.js
  var IS_SAFARI = false;
  async function copyText(source, { safari = IS_SAFARI, clipboard = navigator.clipboard, Item = globalThis.ClipboardItem } = {}) {
    if (!safari || typeof source === "string") {
      await clipboard.writeText(await source);
      return;
    }
    const text = Promise.resolve(source);
    const blob = text.then((value) => new Blob([value], { type: "text/plain" }));
    blob.catch(() => {
    });
    await Promise.all([text, clipboard.write([new Item({ "text/plain": blob })])]);
  }

  // src/popup/popup.js
  var $ = (id) => document.getElementById(id);
  var el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter((c) => c !== null && c !== void 0 && c !== false));
    return node;
  };
  var state = {
    tab: "site",
    folder: null,
    // { id, path } aberta na aba Pastas
    currentTab: null,
    editing: null,
    // item em edição (null = novo)
    returnTo: "main"
  };
  function paintAvatar(node, label) {
    node.textContent = (String(label || "").match(/[\p{L}\p{N}]/u) || ["?"])[0];
  }
  function showMessage(text, kind = "error", link = null) {
    const box = $("message");
    box.replaceChildren(document.createTextNode(text || ""));
    if (link) box.append(" ", el("a", { href: link.href, target: "_blank", rel: "noopener", textContent: link.text }));
    box.className = `msg ${kind}`;
    box.hidden = !text;
  }
  function showView(name) {
    for (const view of ["setup", "login", "main", "detail", "edit"]) $(`view-${view}`).hidden = view !== name;
    const unlocked = ["main", "detail", "edit"].includes(name);
    $("btn-lock").hidden = !unlocked;
    $("btn-new").hidden = !unlocked;
  }
  function handleError(err) {
    if (err?.code === "locked") render().catch(() => {
    });
    showMessage(err?.message || String(err), "error", err?.webUrl ? { href: err.webUrl, text: "Abrir no TeamPass" } : null);
  }
  function askConfirm(lines, acceptLabel) {
    const box = $("confirm");
    $("confirm-text").replaceChildren(...lines.map((line) => el("p", { textContent: line })));
    $("confirm-accept").textContent = acceptLabel;
    box.hidden = false;
    $("confirm-cancel").focus();
    return new Promise((resolve) => {
      const done = (value) => {
        box.hidden = true;
        $("confirm-accept").onclick = null;
        $("confirm-cancel").onclick = null;
        resolve(value);
      };
      $("confirm-accept").onclick = () => done(true);
      $("confirm-cancel").onclick = () => done(false);
    });
  }
  async function copy(source, what) {
    await copyText(source);
    if (IS_SAFARI) {
      showMessage(`Copiado: ${what}. O Safari não permite limpar a área de transferência automaticamente.`, "ok");
      return;
    }
    await send("scheduleClipboardClear");
    showMessage(`Copiado: ${what}. A área de transferência é limpa em 30 s.`, "ok");
  }
  var canFill = () => Boolean(state.currentTab?.url && isInjectableUrl(state.currentTab.url));
  async function fillItem(id) {
    let result = await send("fill", { tabId: state.currentTab.id, id });
    if (result.needsConfirm) {
      if (!await askConfirm(result.warnings, "Preencher mesmo assim")) return;
      result = await send("fill", { tabId: state.currentTab.id, id, confirmed: true });
    }
    window.close();
  }
  function meter(target, password) {
    const bits = estimateBits(password);
    const { level, text } = strengthLabel(bits);
    target.className = `s${level}`;
    target.style.width = password ? `${Math.min(100, Math.max(8, bits / 100 * 100))}%` : "0";
    target.title = password ? `${text} (~${bits} bits)` : "";
    return { bits, text };
  }
  function setupTips() {
    const tip = $("tip");
    const hide = () => {
      tip.hidden = true;
    };
    const show = (event) => {
      const button = event.target.closest?.("[data-tip]");
      if (!button) return hide();
      tip.textContent = button.dataset.tip;
      tip.hidden = false;
      const r = button.getBoundingClientRect();
      const left = r.left + r.width / 2 - tip.offsetWidth / 2;
      tip.style.left = `${Math.max(6, Math.min(left, document.documentElement.clientWidth - tip.offsetWidth - 6))}px`;
      const below = r.bottom + 4;
      tip.style.top = `${below + tip.offsetHeight > window.innerHeight ? r.top - tip.offsetHeight - 4 : below}px`;
    };
    document.addEventListener("mouseover", show);
    document.addEventListener("focusin", show);
    document.addEventListener("mouseleave", hide);
    document.addEventListener("click", hide);
    document.addEventListener("scroll", hide, true);
  }
  function itemRow(item) {
    const li = $("item-template").content.firstElementChild.cloneNode(true);
    paintAvatar(li.querySelector(".avatar"), item.label);
    li.querySelector(".item-title").textContent = item.label || "(sem nome)";
    li.querySelector(".item-sub").textContent = [item.login, state.tab === "folders" && !$("search").value ? item.url : item.folder || item.url].filter(Boolean).join(" · ");
    li.querySelector(".item-main").title = item.description || item.url || "";
    li.querySelector(".item-main").addEventListener("click", () => openDetail(item.id).catch(handleError));
    for (const button of li.querySelectorAll("[data-action]")) {
      const action = button.dataset.action;
      setIcon(button, { fill: "fill", "copy-login": "user", "copy-password": "key", "copy-key": "fileKey" }[action]);
      if (action === "fill" && !canFill()) button.hidden = true;
      if (action === "copy-login" && !item.login) button.hidden = true;
      if (action === "copy-key" && !item.hasPrivateKey) button.hidden = true;
      button.addEventListener("click", async () => {
        showMessage("");
        button.disabled = true;
        try {
          if (action === "fill") await fillItem(item.id);
          if (action === "copy-login") await copy(item.login, "Usuário");
          if (action === "copy-password") await copy(send("getSecret", { id: item.id, field: "password", tabId: state.currentTab?.id }), "Senha");
          if (action === "copy-key") await copy(send("getSecret", { id: item.id, field: "privateKey" }), "Chave privada");
        } catch (err) {
          handleError(err);
        } finally {
          button.disabled = false;
        }
      });
    }
    return li;
  }
  function setList(nodes, emptyText, emptyAction = null) {
    $("list").replaceChildren(...nodes);
    const empty = $("empty");
    empty.hidden = nodes.length > 0;
    empty.replaceChildren(icon("inbox"), el("p", { textContent: emptyText || "" }));
    if (emptyAction && !nodes.length) empty.append(emptyAction);
  }
  async function renderTab() {
    const search = $("search").value.trim();
    for (const b of document.querySelectorAll(".tabs button")) b.classList.toggle("active", b.dataset.tab === state.tab && !search);
    $("panel-generator").hidden = state.tab !== "generator" || Boolean(search);
    $("panel-list").hidden = !$("panel-generator").hidden;
    $("crumbs").hidden = true;
    if (search) {
      const items = await send("search", { query: search });
      setList(items.map(itemRow), "Nenhum resultado.");
      return;
    }
    if (state.tab === "generator") return renderGenerator();
    if (state.tab === "site") return renderSite();
    return renderFolders();
  }
  async function renderSite() {
    if (!canFill()) {
      setList([], "Esta página não aceita preenchimento. Use a busca ou as pastas.");
      return;
    }
    setList([], "Carregando…");
    const items = await send("itemsForUrl", { url: state.currentTab.url, tabId: state.currentTab.id });
    const host = parseLooseUrl(state.currentTab.url)?.hostname || "";
    const add = el("button", { className: "link", type: "button", textContent: `+ Salvar uma credencial para ${host}` });
    add.addEventListener("click", () => openEdit(null).catch(handleError));
    setList(items.map(itemRow), "Nenhuma credencial cadastrada para este site.", add);
  }
  function chevron() {
    const svg = icon("chevron");
    svg.classList.add("chev");
    return svg;
  }
  async function renderFolders() {
    if (state.folder) {
      const crumbs = $("crumbs");
      const back = el("button", { type: "button" }, icon("back"), " Pastas");
      back.addEventListener("click", () => {
        state.folder = null;
        renderTab().catch(handleError);
      });
      crumbs.replaceChildren(back, el("span", { textContent: state.folder.path }));
      crumbs.hidden = false;
      const items = await send("itemsInFolder", { folderId: state.folder.id });
      const add = el("button", { className: "link", type: "button", textContent: "+ Novo item nesta pasta" });
      add.addEventListener("click", () => openEdit(null, { folderId: state.folder.id }).catch(handleError));
      setList(items.map(itemRow), "Pasta vazia.", add);
      return;
    }
    setList([], "Carregando…");
    const folders = await send("folders");
    const rows = folders.map((f) => {
      const li = el(
        "li",
        { className: `folder${f.visible ? "" : " disabled"}`, title: f.visible ? f.path : `${f.path} (sem acesso)` },
        icon("folder"),
        el("span", { className: "name", textContent: f.title }),
        f.visible ? el("span", { className: "count", textContent: String(f.count) }) : null,
        f.visible ? chevron() : null
      );
      li.style.paddingLeft = `${12 + f.level * 18}px`;
      if (f.visible) {
        li.tabIndex = 0;
        const open = () => {
          state.folder = { id: f.id, path: f.path };
          renderTab().catch(handleError);
        };
        li.addEventListener("click", open);
        li.addEventListener("keydown", (e) => e.key === "Enter" && open());
      }
      return li;
    });
    setList(rows, "Nenhuma pasta acessível.");
  }
  async function generatorOptions() {
    const { generatorOptions: saved } = await browser_default.storage.local.get("generatorOptions");
    return { ...DEFAULT_OPTIONS, ...saved || {} };
  }
  async function renderGenerator() {
    const panel = $("panel-generator");
    const opts = await generatorOptions();
    const output = el("code");
    const metaLine = el("div", { className: "gen-meta" });
    const bar = el("span");
    const regen = el("button", { className: "icon-btn", type: "button", title: "Gerar outra" }, icon("refresh"));
    const copyBtn = el("button", { className: "icon-btn", type: "button", title: "Copiar" }, icon("copy"));
    const lenValue = el("strong", { textContent: String(opts.length) });
    const len = el("input", { type: "range", min: 8, max: 64, value: opts.length });
    const checks = [
      ["upper", "Maiúsculas (A-Z)"],
      ["lower", "Minúsculas (a-z)"],
      ["digits", "Números (0-9)"],
      ["symbols", "Símbolos (!@#…)"],
      ["avoidAmbiguous", "Evitar ambíguos (l, 1, O, 0)"]
    ].map(([key, label]) => {
      const input = el("input", { type: "checkbox", checked: Boolean(opts[key]) });
      input.dataset.key = key;
      return el("label", {}, input, document.createTextNode(label));
    });
    const useBtn = el("button", { className: "primary", type: "button", textContent: "Usar em novo item" });
    const read = () => {
      const o = { length: Number(len.value) };
      for (const label of checks) {
        const input = label.querySelector("input");
        o[input.dataset.key] = input.checked;
      }
      return o;
    };
    const generate = () => {
      try {
        const o = read();
        lenValue.textContent = String(o.length);
        output.textContent = generatePassword(o);
        const { bits, text } = meter(bar, output.textContent);
        metaLine.textContent = `${text} · ~${bits} bits de entropia`;
        browser_default.storage.local.set({ generatorOptions: o });
      } catch (err) {
        output.textContent = "";
        metaLine.textContent = err.message;
      }
    };
    len.addEventListener("input", generate);
    for (const label of checks) label.querySelector("input").addEventListener("change", generate);
    regen.addEventListener("click", generate);
    copyBtn.addEventListener("click", () => copy(output.textContent, "Senha").catch(handleError));
    useBtn.addEventListener("click", () => openEdit(null, { password: output.textContent }).catch(handleError));
    panel.replaceChildren(
      el(
        "div",
        { className: "card gen-card" },
        el("div", { className: "gen-output" }, output, regen, copyBtn),
        el("div", { className: "strength" }, bar),
        metaLine,
        el("div", { className: "gen-len" }, el("span", { textContent: "Tamanho" }), len, lenValue),
        el("div", { className: "gen-opts" }, ...checks),
        el("div", { className: "row" }, useBtn)
      )
    );
    generate();
  }
  function field(label, value, { secret = false, mono = false, multiline = false, link = false, copyAs = "", copyValue = null } = {}) {
    if (!value && !secret) return null;
    const dd = el("dd", { className: mono || secret ? "mono" : "" });
    let revealed = false;
    const paint = () => {
      dd.textContent = secret && !revealed ? "••••••••••••" : value;
    };
    paint();
    const actions = [];
    if (secret) {
      const eye = el("button", { className: "icon-btn", type: "button", title: "Mostrar/ocultar" }, icon("eye"));
      eye.addEventListener("click", () => {
        revealed = !revealed;
        setIcon(eye, revealed ? "eyeOff" : "eye");
        paint();
      });
      actions.push(eye);
    }
    if (link) {
      const href = /^https?:\/\//i.test(value) ? value : `https://${value}`;
      const open = el("button", { className: "icon-btn", type: "button", title: "Abrir" }, icon("external"));
      open.addEventListener("click", () => browser_default.tabs.create({ url: href }).then(() => window.close()));
      actions.push(open);
    }
    const copyBtn = el("button", { className: "icon-btn", type: "button", title: "Copiar" }, icon("copy"));
    copyBtn.addEventListener("click", () => copy(copyValue ? copyValue() : value, copyAs || label).catch(handleError));
    actions.push(copyBtn);
    return el("div", { className: multiline ? "multiline" : "" }, el("div", { className: "val" }, el("dt", { textContent: label }), dd), ...actions);
  }
  async function openDetail(id) {
    showMessage("");
    const item = await send("getItem", { id });
    state.returnTo = "main";
    $("detail-title").textContent = item.label || "(sem nome)";
    paintAvatar($("detail-avatar"), item.label);
    $("detail-folder").replaceChildren(...item.folder ? [icon("folder"), document.createTextNode(item.folder)] : []);
    $("detail-fields").replaceChildren(
      ...[
        field("Usuário", item.login, { mono: true }),
        field("Senha", item.password, {
          secret: true,
          copyValue: () => send("getSecret", { id: item.id, field: "password", tabId: state.currentTab?.id })
        }),
        field("URL", item.url, { link: true }),
        field("E-mail", item.email),
        ...(item.fields || []).map((f) => field(f.title, f.value, { secret: f.masked, mono: f.multiline, multiline: f.multiline })),
        field("Descrição", item.description, { multiline: true })
      ].filter(Boolean)
    );
    $("detail-fill").hidden = !canFill();
    $("detail-fill").onclick = () => fillItem(item.id).catch(handleError);
    $("detail-web").href = item.webUrl;
    $("detail-edit").onclick = () => openEdit(item).catch(handleError);
    showView("detail");
  }
  async function openEdit(item, prefill = {}) {
    showMessage("");
    state.editing = item;
    state.returnTo = item ? "detail" : "main";
    const folders = (await send("folders")).filter((f) => f.visible);
    const select = $("f-folder");
    select.replaceChildren(...folders.map((f) => el("option", { value: String(f.id), textContent: f.path })));
    const { lastFolderId } = await browser_default.storage.local.get("lastFolderId");
    const page = canFill() ? parseLooseUrl(state.currentTab.url) : null;
    const values = item ? { ...item } : {
      label: page?.hostname || "",
      url: page ? page.origin : "",
      login: "",
      email: "",
      description: "",
      folderId: prefill.folderId ?? lastFolderId ?? folders[0]?.id,
      password: prefill.password || generatePassword(await generatorOptions())
    };
    $("edit-title").textContent = item ? `Editar: ${item.label}` : "Novo item";
    $("f-label").value = values.label || "";
    select.value = String(values.folderId ?? "");
    $("f-login").value = values.login || "";
    $("f-password").value = values.password || "";
    $("f-password").type = item ? "password" : "text";
    $("f-url").value = values.url || "";
    $("f-email").value = values.email || "";
    $("f-description").value = values.description || "";
    meter($("f-meter"), $("f-password").value);
    $("edit-note").hidden = !item;
    $("edit-note").textContent = item ? 'A atualização pela API exige TeamPass 3.1.7 ou superior. Em versões anteriores, use "Abrir no TeamPass".' : "";
    if (!folders.length) showMessage("Nenhuma pasta disponível para criar itens com o seu usuário.");
    showView("edit");
    $("f-label").focus();
  }
  async function saveEdit() {
    const values = {
      label: $("f-label").value.trim(),
      folderId: Number($("f-folder").value),
      login: $("f-login").value.trim(),
      password: $("f-password").value,
      url: $("f-url").value.trim(),
      email: $("f-email").value.trim(),
      description: $("f-description").value
    };
    const button = $("edit-save");
    button.disabled = true;
    showMessage("");
    try {
      if (state.editing) {
        const fields = {};
        for (const [key, value] of Object.entries(values)) {
          if (String(state.editing[key] ?? "") !== String(value ?? "")) fields[key] = value;
        }
        if (!Object.keys(fields).length) {
          showMessage("Nada foi alterado.", "ok");
          return;
        }
        await send("updateItem", { id: state.editing.id, fields });
        await openDetail(state.editing.id);
        showMessage("Item atualizado no TeamPass.", "ok");
      } else {
        const { id } = await send("createItem", { item: values });
        showView("main");
        await renderTab();
        if (id) await openDetail(id);
        showMessage("Item salvo no TeamPass.", "ok");
      }
    } catch (err) {
      handleError(err);
    } finally {
      button.disabled = false;
    }
  }
  async function render() {
    const status = await send("status");
    if (!status.configured || !status.permission) {
      showView("setup");
      if (status.configured && !status.permission) {
        showMessage("Falta conceder à extensão acesso ao servidor TeamPass (em Opções).", "warn");
      }
      return;
    }
    if (!status.unlocked) {
      showView("login");
      $("login-user").value = status.login || "";
      $("login-server").textContent = `Servidor: ${new URL(status.serverUrl).host}`;
      (status.login ? $("login-pass") : $("login-user")).focus();
      return;
    }
    showView("main");
    $("search").focus();
    await renderTab();
  }
  function debounce(fn, ms) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }
  async function init() {
    [state.currentTab] = await browser_default.tabs.query({ active: true, currentWindow: true });
    if (!canFill()) state.tab = "folders";
    setupTips();
    $("search-wrap").prepend(icon("search"));
    setIcon($("btn-new"), "plus");
    setIcon($("btn-lock"), "lock");
    setIcon($("btn-settings"), "settings");
    setIcon($("detail-back"), "back");
    setIcon($("detail-edit"), "edit");
    setIcon($("edit-back"), "back");
    setIcon($("f-reveal"), "eye");
    setIcon($("f-generate"), "refresh");
    $("detail-web").prepend(icon("external"), " ");
    const openOptions = () => browser_default.runtime.openOptionsPage().then(() => window.close());
    $("btn-settings").addEventListener("click", openOptions);
    $("open-options").addEventListener("click", openOptions);
    $("btn-new").addEventListener("click", () => openEdit(null, state.folder ? { folderId: state.folder.id } : {}).catch(handleError));
    $("btn-lock").addEventListener("click", async () => {
      await send("logout");
      showMessage("Sessão bloqueada.", "ok");
      await render();
    });
    $("view-login").addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = $("login-submit");
      button.disabled = true;
      showMessage("");
      try {
        await send("login", { login: $("login-user").value.trim(), password: $("login-pass").value });
        $("login-pass").value = "";
        await render();
      } catch (err) {
        showMessage(err.message);
      } finally {
        button.disabled = false;
      }
    });
    for (const tab of document.querySelectorAll(".tabs button")) {
      tab.addEventListener("click", () => {
        state.tab = tab.dataset.tab;
        $("search").value = "";
        showMessage("");
        renderTab().catch(handleError);
      });
    }
    $("search").addEventListener("input", debounce(() => renderTab().catch(handleError), 250));
    const backToMain = () => {
      showMessage("");
      showView("main");
      renderTab().catch(handleError);
    };
    $("detail-back").addEventListener("click", backToMain);
    const leaveEdit = () => {
      if (state.returnTo === "detail" && state.editing) openDetail(state.editing.id).catch(handleError);
      else backToMain();
    };
    $("edit-back").addEventListener("click", leaveEdit);
    $("edit-cancel").addEventListener("click", leaveEdit);
    $("view-edit").addEventListener("submit", (e) => {
      e.preventDefault();
      saveEdit();
    });
    $("f-reveal").addEventListener("click", () => {
      const input = $("f-password");
      input.type = input.type === "password" ? "text" : "password";
      setIcon($("f-reveal"), input.type === "password" ? "eye" : "eyeOff");
    });
    $("f-generate").addEventListener("click", async () => {
      $("f-password").value = generatePassword(await generatorOptions());
      $("f-password").type = "text";
      meter($("f-meter"), $("f-password").value);
    });
    $("f-password").addEventListener("input", () => meter($("f-meter"), $("f-password").value));
    await render();
  }
  init().catch(handleError);
})();
