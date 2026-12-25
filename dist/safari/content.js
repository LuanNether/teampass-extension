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

  // src/content/index.js
  if (!window.__teampassExt && window.top === window) {
    window.__teampassExt = true;
    init();
  }
  function init() {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const logo = () => {
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      const parts = [
        ["rect", { width: 24, height: 24, rx: 6, fill: "#0277bd" }],
        ["circle", { cx: 12, cy: 9.6, r: 3.8, fill: "#fff" }],
        ["path", { d: "M10.6 11h2.8l1 7h-4.8z", fill: "#fff" }]
      ];
      for (const [tag, attrs] of parts) {
        const node = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
        svg.append(node);
      }
      return svg;
    };
    const host = document.createElement("teampass-ext");
    host.style.cssText = "all:initial;position:absolute;top:0;left:0;width:0;height:0;z-index:2147483647;";
    const root = host.attachShadow({ mode: "closed" });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
    :host { all: initial; }
    * { box-sizing: border-box; font: 13px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, sans-serif; }
    .icon { position: fixed; width: 18px; height: 18px; border: 0; padding: 0; margin: 0; cursor: pointer;
      background: none; opacity: .85; z-index: 2147483647; line-height: 0; }
    .icon svg { width: 100%; height: 100%; display: block; }
    .icon:hover { opacity: 1; }
    .menu, .bar { position: fixed; z-index: 2147483647; background: #fff; color: #1b2430; border: 1px solid #c9d3de;
      border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,.18); }
    .menu { min-width: 260px; max-width: 360px; max-height: 300px; overflow: auto; padding: 4px; }
    .menu button { display: block; width: 100%; text-align: left; border: 0; background: none; padding: 7px 9px;
      border-radius: 6px; cursor: pointer; color: inherit; }
    .menu button:hover, .menu button:focus { background: #e9f6fe; outline: none; }
    .t { font-weight: 600; } .s { color: #5d6b7a; font-size: 12px; }
    .info { padding: 8px 9px; color: #5d6b7a; }
    .sep { border-top: 1px solid #e3e8ee; margin: 4px 0; }
    .bar { top: 12px; right: 12px; width: 340px; padding: 12px; }
    .bar h3 { margin: 0 0 8px; font-weight: 700; font-size: 14px; display: flex; gap: 8px; align-items: center; }
    .bar h3 svg { width: 18px; height: 18px; flex: none; }
    .bar label { display: block; font-weight: 600; margin: 8px 0 3px; font-size: 12px; }
    .bar input, .bar select { width: 100%; padding: 6px 8px; border: 1px solid #c9d3de; border-radius: 6px; background: #fff; color: #1b2430; }
    .row { display: flex; gap: 8px; margin-top: 10px; justify-content: flex-end; flex-wrap: wrap; }
    .row button { border: 1px solid #c9d3de; background: #f5f7fa; color: #1b2430; padding: 6px 12px; border-radius: 6px; cursor: pointer; }
    .row button.p { background: #0277bd; border-color: #0277bd; color: #fff; font-weight: 600; }
    .msg { margin-top: 8px; font-size: 12px; } .err { color: #b42318; } .ok { color: #1a7f37; }
    a { color: #0277bd; }
    @media (prefers-color-scheme: dark) {
      .menu, .bar { background: #1f2630; color: #e6edf3; border-color: #2d3540; }
      .menu button:hover, .menu button:focus { background: #2b3644; }
      .s, .info { color: #9aa7b4; } .sep { border-color: #2d3540; }
      .bar input, .bar select { background: #161b22; color: #e6edf3; border-color: #2d3540; }
      .row button { background: #2b3644; color: #e6edf3; border-color: #2d3540; }
      .row button.p { background: #4fc3f7; border-color: #4fc3f7; color: #0b1220; }
      a { color: #4fc3f7; }
    }`);
    root.adoptedStyleSheets = [sheet];
    (document.body || document.documentElement).append(host);
    const send = async (type, payload = {}) => {
      const res = await browser_default.runtime.sendMessage({ type, ...payload });
      if (!res?.ok) {
        const err = new Error(res?.error?.message || "Erro");
        err.code = res?.error?.code;
        err.webUrl = res?.error?.webUrl;
        throw err;
      }
      return res.data;
    };
    const el = (tag, props = {}, ...children) => {
      const node = Object.assign(document.createElement(tag), props);
      node.append(...children.filter((c) => c !== null && c !== void 0));
      return node;
    };
    const visible = (input) => {
      if (!input.isConnected || input.disabled || input.readOnly) return false;
      const r = input.getBoundingClientRect();
      if (r.width < 40 || r.height < 14) return false;
      const st = getComputedStyle(input);
      return st.visibility !== "hidden" && st.display !== "none" && Number(st.opacity) > 0.05;
    };
    const USER_SEL = 'input[type="email"], input[type="text"], input[type="tel"], input:not([type])';
    function findLoginFields() {
      const groups = /* @__PURE__ */ new Map();
      for (const pass of document.querySelectorAll('input[type="password"]')) {
        if (!visible(pass)) continue;
        const scope = pass.form || document;
        if (!groups.has(scope)) groups.set(scope, { scope, passwords: [], user: null });
        groups.get(scope).passwords.push(pass);
      }
      for (const group of groups.values()) {
        const first = group.passwords[0];
        for (const input of group.scope.querySelectorAll(USER_SEL)) {
          if (visible(input) && input.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING) group.user = input;
        }
      }
      if (!groups.size) {
        const lone = [...document.querySelectorAll(USER_SEL)].find(
          (i) => visible(i) && /user|login|email|usuario|username/i.test(`${i.name} ${i.id} ${i.autocomplete}`)
        );
        if (lone) groups.set(lone.form || document, { scope: lone.form || document, passwords: [], user: lone });
      }
      return [...groups.values()];
    }
    const isNewPasswordForm = (group) => group.passwords.length >= 2 || group.passwords.some((p) => /new-password/i.test(p.autocomplete || ""));
    const icons = /* @__PURE__ */ new Map();
    let menu = null;
    function placeIcon(input, button) {
      const r = input.getBoundingClientRect();
      const size = Math.min(18, Math.max(14, r.height - 8));
      button.style.width = button.style.height = `${size}px`;
      button.style.top = `${r.top + (r.height - size) / 2}px`;
      button.style.left = `${r.right - size - 6}px`;
      button.style.display = r.bottom < 0 || r.top > innerHeight ? "none" : "";
    }
    function scan() {
      const groups = findLoginFields();
      const seen = /* @__PURE__ */ new Set();
      for (const group of groups) {
        for (const input of [group.user, ...group.passwords].filter(Boolean)) {
          seen.add(input);
          let entry = icons.get(input);
          if (!entry) {
            const button = el("button", { className: "icon", title: "TeamPass", type: "button" }, logo());
            button.addEventListener("mousedown", (e) => e.preventDefault());
            button.addEventListener("click", (e) => {
              if (!e.isTrusted) return;
              e.stopPropagation();
              openMenu(input, icons.get(input).group);
            });
            root.append(button);
            entry = { button, group };
            icons.set(input, entry);
          }
          entry.group = group;
          placeIcon(input, entry.button);
        }
      }
      for (const [input, entry] of icons) {
        if (!seen.has(input)) {
          entry.button.remove();
          icons.delete(input);
        }
      }
    }
    let raf = 0;
    const reposition = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const [input, entry] of icons) placeIcon(input, entry.button);
        if (menu?.anchor) positionMenu(menu.anchor);
      });
    };
    let scanTimer = 0;
    const scheduleScan = () => {
      clearTimeout(scanTimer);
      scanTimer = setTimeout(scan, 300);
    };
    addEventListener("scroll", reposition, true);
    addEventListener("resize", reposition);
    new MutationObserver(scheduleScan).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["type", "style", "class", "hidden"] });
    scan();
    function closeMenu() {
      menu?.node.remove();
      menu = null;
    }
    function positionMenu(input) {
      const r = input.getBoundingClientRect();
      menu.node.style.left = `${Math.max(8, Math.min(r.left, innerWidth - 370))}px`;
      menu.node.style.top = `${r.bottom + 4}px`;
    }
    document.addEventListener("mousedown", (e) => {
      if (menu && !e.composedPath().includes(host)) closeMenu();
    }, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    }, true);
    function setValue(input, value) {
      if (!input) return;
      input.focus();
      const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value")?.set;
      if (setter) setter.call(input, value);
      else input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
    async function openMenu(input, group) {
      closeMenu();
      const node = el("div", { className: "menu", role: "menu" });
      menu = { node, anchor: input };
      root.append(node);
      positionMenu(input);
      node.append(el("div", { className: "info", textContent: "Carregando…" }));
      let data;
      try {
        data = await send("cs:items");
      } catch (err) {
        node.replaceChildren(el("div", { className: "info", textContent: err.message }));
        return;
      }
      node.replaceChildren();
      if (!data.unlocked) {
        node.append(el("div", { className: "info", textContent: "TeamPass bloqueado. Clique no ícone da extensão na barra do navegador para entrar." }));
      } else if (!data.items.length) {
        node.append(el("div", { className: "info", textContent: "Nenhuma credencial do TeamPass para este site." }));
      }
      for (const item of data.items) {
        const b = el("button", { type: "button", role: "menuitem" }, el("div", { className: "t", textContent: item.label || "(sem nome)" }), el("div", { className: "s", textContent: item.login || "" }));
        b.addEventListener("click", async (e) => {
          if (!e.isTrusted) return;
          try {
            const cred = await send("cs:fill", { id: item.id });
            if (group.user && cred.login) setValue(group.user, cred.login);
            if (group.passwords[0]) setValue(group.passwords[0], cred.password);
            closeMenu();
          } catch (err) {
            node.replaceChildren(el("div", { className: "info", textContent: err.message }));
          }
        });
        node.append(b);
      }
      if (group.passwords.length) {
        node.append(el("div", { className: "sep" }));
        const gen = el("button", { type: "button" }, el("div", { className: "t", textContent: "Gerar senha forte" }), el("div", { className: "s", textContent: isNewPasswordForm(group) ? "Preenche os campos de nova senha" : "Preenche o campo de senha" }));
        gen.addEventListener("click", async (e) => {
          if (!e.isTrusted) return;
          const { generatorOptions } = await browser_default.storage.local.get("generatorOptions");
          const pwd = generatePassword(generatorOptions || {});
          const targets = isNewPasswordForm(group) && group.passwords.length >= 3 ? group.passwords.slice(1) : group.passwords;
          for (const p of targets) setValue(p, pwd);
          closeMenu();
        });
        node.append(gen);
      }
    }
    let lastCapture = "";
    function collect(scopeHint) {
      const groups = findLoginFields().filter((g) => g.passwords.some((p) => p.value));
      const group = groups.find((g) => scopeHint && (g.scope === scopeHint || g.scope.contains?.(scopeHint))) || groups[0];
      if (!group) return null;
      const values = group.passwords.map((p) => p.value).filter(Boolean);
      let password = values[0];
      if (values.length >= 3) password = values[1];
      else if (values.length === 2 && values[0] !== values[1]) password = values[1];
      return { username: group.user?.value.trim() || shownUsername(), password };
    }
    function shownUsername() {
      const input = [...document.querySelectorAll(`${USER_SEL}, input[type="hidden"][autocomplete="username"]`)].find(
        (i) => i.value.trim() && /user|login|email|usuario/i.test(`${i.name} ${i.id} ${i.autocomplete}`)
      );
      return input?.value.trim() || "";
    }
    async function onSubmitLike(target) {
      const cred = collect(target?.form || target);
      if (!cred?.password) return;
      const sig = `${cred.username}\0${cred.password}`;
      if (sig === lastCapture) return;
      lastCapture = sig;
      try {
        await send("cs:capture", cred);
      } catch {
      }
    }
    document.addEventListener("submit", (e) => e.isTrusted && onSubmitLike(e.target), true);
    document.addEventListener("click", (e) => {
      if (!e.isTrusted) return;
      const btn = e.target.closest?.('button, input[type="submit"], input[type="button"], [role="button"]');
      if (!btn || e.composedPath().includes(host)) return;
      const text = `${btn.textContent || ""} ${btn.value || ""} ${btn.id} ${btn.name || ""}`.toLowerCase();
      if (btn.type === "submit" || /entrar|login|log in|sign in|acessar|continuar|salvar|save|cadastr|registr|submit/.test(text)) {
        onSubmitLike(btn);
      }
    }, true);
    document.addEventListener("keydown", (e) => {
      if (e.isTrusted && e.key === "Enter" && e.target instanceof HTMLInputElement && e.target.type === "password") onSubmitLike(e.target);
    }, true);
    let bar = null;
    async function showPendingBar() {
      if (bar) return;
      let pending;
      try {
        pending = await send("cs:pending");
      } catch {
        return;
      }
      if (!pending || bar) return;
      const node = el("div", { className: "bar", role: "dialog" });
      bar = node;
      const close = () => {
        node.remove();
        bar = null;
      };
      const msg = el("div", { className: "msg" });
      const header = el("h3", {}, logo(), document.createTextNode(pending.kind === "new" ? "Salvar no TeamPass?" : "Atualizar senha no TeamPass?"));
      node.append(header);
      let labelInput;
      let folderSelect;
      if (pending.kind === "new") {
        node.append(el("div", { className: "s", textContent: `${pending.username || "(sem usuário)"} em ${pending.host}` }));
        labelInput = el("input", { value: pending.host, maxLength: 200 });
        folderSelect = el("select");
        for (const f of pending.folders) {
          folderSelect.append(el("option", { value: String(f.id), textContent: f.path, selected: f.id === pending.lastFolderId }));
        }
        node.append(el("label", { textContent: "Nome" }), labelInput, el("label", { textContent: "Pasta" }), folderSelect);
        if (!pending.folders.length) msg.append(el("span", { className: "err", textContent: "Nenhuma pasta disponível para o seu usuário." }));
      } else {
        node.append(el("div", { className: "s", textContent: `"${pending.itemLabel}" · ${pending.username}` }));
      }
      const primary = el("button", { className: "p", type: "button", textContent: pending.kind === "new" ? "Salvar" : "Atualizar" });
      const later = el("button", { type: "button", textContent: "Agora não" });
      node.append(msg, el("div", { className: "row" }, later, primary));
      root.append(node);
      later.addEventListener("click", async (e) => {
        if (!e.isTrusted) return;
        close();
        await send("cs:resolve", { action: "dismiss" }).catch(() => {
        });
      });
      primary.addEventListener("click", async (e) => {
        if (!e.isTrusted) return;
        primary.disabled = true;
        msg.replaceChildren();
        try {
          await send("cs:resolve", {
            action: pending.kind === "new" ? "save" : "update",
            label: labelInput?.value.trim(),
            folderId: folderSelect ? Number(folderSelect.value) : void 0
          });
          msg.append(el("span", { className: "ok", textContent: pending.kind === "new" ? "Salvo no TeamPass." : "Senha atualizada." }));
          setTimeout(close, 1800);
        } catch (err) {
          primary.disabled = false;
          msg.append(el("span", { className: "err", textContent: err.message }));
          if (err.webUrl) {
            msg.append(document.createTextNode(" "), el("a", { href: err.webUrl, target: "_blank", rel: "noopener", textContent: "Abrir no TeamPass" }));
            primary.remove();
          }
        }
      });
    }
    browser_default.runtime.onMessage.addListener((message, sender) => {
      if (sender.id === browser_default.runtime.id && message?.type === "cs:showPending") showPendingBar();
    });
    showPendingBar();
  }
})();
