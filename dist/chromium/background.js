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
              constructor(createItem2, items = void 0) {
                super(items);
                this.createItem = createItem2;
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
              let cache2 = /* @__PURE__ */ Object.create(null);
              let handlers = {
                has(proxyTarget2, prop) {
                  return prop in target || prop in cache2;
                },
                get(proxyTarget2, prop, receiver) {
                  if (prop in cache2) {
                    return cache2[prop];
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
                    Object.defineProperty(cache2, prop, {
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
                  cache2[prop] = value;
                  return value;
                },
                set(proxyTarget2, prop, value, receiver) {
                  if (prop in cache2) {
                    cache2[prop] = value;
                  } else {
                    target[prop] = value;
                  }
                  return true;
                },
                defineProperty(proxyTarget2, prop, desc) {
                  return Reflect.defineProperty(cache2, prop, desc);
                },
                deleteProperty(proxyTarget2, prop) {
                  return Reflect.deleteProperty(cache2, prop);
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

  // src/shared/settings.js
  var BUILD_DEFAULT_URL = true ? "" : "";
  var DEFAULTS = Object.freeze({
    serverUrl: BUILD_DEFAULT_URL,
    login: "",
    apiKey: "",
    autoLockMinutes: 15,
    pageIntegration: false,
    keepAlive: false
  });
  var MANAGED_KEYS = ["serverUrl", "apiKey", "autoLockMinutes", "keepAlive"];
  async function getManagedSettings() {
    try {
      const managed = await browser_default.storage.managed.get(MANAGED_KEYS) || {};
      return Object.fromEntries(Object.entries(managed).filter(([, v]) => v !== void 0 && v !== ""));
    } catch {
      return {};
    }
  }
  async function getSettings() {
    const local = await browser_default.storage.local.get(Object.keys(DEFAULTS));
    const managed = await getManagedSettings();
    return { ...DEFAULTS, ...local, ...managed, managedKeys: Object.keys(managed) };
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
  function hostOf(value) {
    const url = parseLooseUrl(value);
    if (!url || !url.hostname) return "";
    return url.hostname.toLowerCase().replace(/^www\./, "").replace(/\.$/, "");
  }
  function hostMatches(pageUrl, itemUrl) {
    const page = hostOf(pageUrl);
    const item = hostOf(itemUrl);
    if (!page || !item) return false;
    return page === item || page.endsWith(`.${item}`);
  }
  function isLocalHost(hostname) {
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
  }
  function isSecurePageUrl(value) {
    let url;
    try {
      url = new URL(value);
    } catch {
      return false;
    }
    if (url.protocol === "https:") return true;
    return url.protocol === "http:" && isLocalHost(url.hostname);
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
  function normalizeServerUrl(value) {
    const url = parseLooseUrl(value);
    if (!url) throw new Error("Informe a URL do TeamPass.");
    if (url.protocol !== "https:") throw new Error("O TeamPass deve ser acessado por HTTPS.");
    let path = url.pathname.replace(/\/+$/, "");
    path = path.replace(/\/api(\/index\.php)?$/i, "").replace(/\/index\.php$/i, "");
    return `${url.origin}${path}`;
  }
  function originPattern(serverUrl) {
    const url = new URL(serverUrl);
    return `${url.protocol}//${url.hostname}/*`;
  }
  function foldText(value) {
    return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  // src/shared/match.js
  var SECOND_LEVEL = /* @__PURE__ */ new Set(["com", "net", "org", "gov", "edu", "mil", "co", "ac", "jus", "leg", "ind", "adv", "eng", "inf", "tur"]);
  var MAX_COMPARED = 8;
  function searchTermFor(pageUrl) {
    const host = hostOf(pageUrl);
    const labels = host.split(".");
    if (/^[\d.]+$/.test(host) || host.startsWith("[") || labels.length <= 2) return host;
    const [second, top] = labels.slice(-2);
    return labels.slice(top.length === 2 && SECOND_LEVEL.has(second) ? -3 : -2).join(".");
  }
  function closeness(pageUrl, itemUrl) {
    const page = parseLooseUrl(pageUrl);
    const item = parseLooseUrl(itemUrl);
    if (!page || !item) return 0;
    const path = item.pathname.replace(/\/+$/, "");
    return (hostOf(pageUrl) === hostOf(itemUrl) ? 1e4 : 0) + (page.port === item.port ? 5e3 : 0) + (path && `${page.pathname}/`.startsWith(`${path}/`) ? Math.min(path.length, 4e3) : 0);
  }
  function sortByCloseness(pageUrl, items) {
    return items.map((item) => ({ item, score: closeness(pageUrl, item.url) })).sort((a, b) => b.score - a.score).map(({ item }) => item);
  }
  function samePort(pageUrl, items) {
    const port = parseLooseUrl(pageUrl)?.port ?? "";
    const portOf = (item) => parseLooseUrl(item.url)?.port ?? "";
    const exact = items.filter((i) => portOf(i) === port);
    return exact.length ? exact : items.filter((i) => portOf(i) === "");
  }
  var sameLogin = (a, b) => foldText(a).trim() === foldText(b).trim();
  var mayBeSameLogin = (a, b) => !a || !b || sameLogin(a, b);
  async function decideCapture({ url, username = "", password, matches, used = null, readItem }) {
    if (used) {
      const item = await readItem(used.id);
      if (item && mayBeSameLogin(item.login, username)) {
        if (item.password === password) return { kind: "known", target: item };
        if (used.how === "fill") return { kind: "update", target: item };
      }
    }
    const candidates = samePort(url, sortByCloseness(url, matches)).filter((i) => mayBeSameLogin(i.login, username));
    const exact = candidates.filter((i) => sameLogin(i.login, username));
    const ordered = [...exact, ...candidates.filter((i) => !exact.includes(i))];
    const read = await Promise.all(ordered.slice(0, MAX_COMPARED).map((i) => readItem(i.id)));
    const known = read.find((i) => i && i.password === password);
    if (known) return { kind: "known", target: known };
    const target = exact[0] ?? (!username && candidates.length === 1 ? candidates[0] : null);
    return target ? { kind: "update", target } : { kind: "new", target: null };
  }

  // src/inject/fill.js
  function fillCredentials(username, password) {
    const visible = (el) => {
      if (!el || el.disabled || el.readOnly) return false;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none") return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const setValue = (el, value) => {
      el.focus();
      const proto = Object.getPrototypeOf(el);
      const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
      if (setter) setter.call(el, value);
      else el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const userSelector = 'input[autocomplete="username"], input[type="email"], input[type="text"], input[type="tel"], input:not([type])';
    const passwords = [...document.querySelectorAll('input[type="password"]')].filter(visible);
    const pass = passwords[0] || null;
    const scope = pass?.form || document;
    const candidates = [...scope.querySelectorAll(userSelector)].filter(visible);
    let user = null;
    if (pass) {
      for (const el of candidates) {
        if (el.compareDocumentPosition(pass) & Node.DOCUMENT_POSITION_FOLLOWING) user = el;
      }
    } else {
      user = candidates.find((el) => /user|login|email|usuario/i.test(`${el.name} ${el.id} ${el.autocomplete}`)) || candidates[0] || null;
    }
    if (user && username) setValue(user, username);
    if (pass && password) setValue(pass, password);
    return { user: Boolean(user && username), password: Boolean(pass && password) };
  }

  // src/background/teampass.js
  var TeamPassError = class extends Error {
    constructor(message, { status: status2 = 0, code = "error", detail = "" } = {}) {
      super(message);
      this.name = "TeamPassError";
      this.status = status2;
      this.code = code;
      this.detail = detail;
    }
  };
  function parseLenientJson(text) {
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch {
    }
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch !== "{" && ch !== "[") continue;
      try {
        return JSON.parse(text.slice(i));
      } catch {
      }
    }
    return null;
  }
  function describeAuthFailure(detail) {
    const d = String(detail || "");
    if (/password\s*:\s*not valid/i.test(d)) return "Senha do TeamPass incorreta.";
    if (/not allowed to use api/i.test(d)) return "Seu usuário não está habilitado para usar a API do TeamPass (peça ao administrador).";
    if (/user password is requested/i.test(d)) return "Informe usuário, senha e chave de API.";
    if (/apikey\s*:\s*not valid/i.test(d)) {
      return "Usuário não encontrado ou sem chave de API no TeamPass. Confira o nome de usuário (o mesmo do login no TeamPass).";
    }
    if (/login failed\.?\s*\(\s*\)/i.test(d) || /apikey/i.test(d)) {
      return "A chave de API não corresponde ao seu usuário. Use a chave de API PESSOAL exibida no seu perfil do TeamPass.";
    }
    return `Falha no login do TeamPass${d ? `: ${d}` : "."}`;
  }
  function decodeJwtExpiry(token) {
    try {
      const payload = token.split(".")[1];
      const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
      const json = JSON.parse(atob(base64.padEnd(base64.length + (4 - base64.length % 4) % 4, "=")));
      return typeof json.exp === "number" ? json.exp * 1e3 : null;
    } catch {
      return null;
    }
  }
  function toList(payload) {
    if (Array.isArray(payload)) return payload;
    if (payload && typeof payload === "object") {
      if (Array.isArray(payload.data)) return payload.data;
      if (Array.isArray(payload.items)) return payload.items;
      return Object.values(payload).filter((v) => v && typeof v === "object");
    }
    return [];
  }
  function normalizeItem(raw) {
    return {
      id: Number(raw.id ?? raw.item_id),
      label: decodeEntities(String(raw.label ?? raw.title ?? "")).trim(),
      login: String(raw.login ?? "").trim(),
      email: String(raw.email ?? "").trim(),
      url: String(raw.url ?? "").trim(),
      description: stripHtml(raw.description ?? ""),
      folderId: Number(raw.id_tree ?? raw.folder_id ?? raw.folderId ?? 0) || null,
      folder: decodeEntities(String(raw.path || raw.folder_label || raw.folder || "")).trim(),
      // Só indica se existe: o valor da chave nunca vai nas listas nem no cache.
      hasPrivateKey: privateKeyOf(raw) !== ""
    };
  }
  function customFieldsOf(raw) {
    return (Array.isArray(raw?.fields) ? raw.fields : []).map((f) => ({
      id: Number(f?.id) || 0,
      title: decodeEntities(String(f?.title ?? "")).trim(),
      masked: Number(f?.masked) === 1,
      multiline: f?.type === "textarea",
      value: String(f?.value ?? "")
    })).filter((f) => f.value !== "");
  }
  function privateKeyOf(raw) {
    return customFieldsOf(raw).find((f) => /chave\s+privada|private\s*key/i.test(f.title))?.value ?? "";
  }
  function secretOf(raw) {
    return String(raw.pwd ?? raw.password ?? "");
  }
  function stripHtml(value) {
    return String(value).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);
  }
  function searchItems(items, query, limit = 50) {
    const terms = foldText(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return items.filter((item) => {
      const haystack = foldText(`${item.label} ${item.login} ${item.email} ${item.url} ${item.folder} ${item.description}`);
      return terms.every((t) => haystack.includes(t));
    }).slice(0, limit);
  }
  var TeamPassClient = class {
    constructor({ baseUrl, fetchImpl = globalThis.fetch?.bind(globalThis), timeoutMs = 15e3 }) {
      this.baseUrl = normalizeServerUrl(baseUrl);
      this.fetch = fetchImpl;
      this.timeoutMs = timeoutMs;
    }
    url(path, params = {}) {
      const url = new URL(`${this.baseUrl}/api/index.php/${path}`);
      for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
      return url.toString();
    }
    async call(path, { method = "GET", token, params, body } = {}) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      let response;
      try {
        response = await this.fetch(this.url(path, params), {
          method,
          headers: {
            Accept: "application/json",
            ...body ? { "Content-Type": "application/json" } : {},
            ...token ? { Authorization: `Bearer ${token}` } : {}
          },
          body: body ? JSON.stringify(body) : void 0,
          credentials: "omit",
          cache: "no-store",
          redirect: "error",
          signal: controller.signal
        });
      } catch (err) {
        if (err?.name === "AbortError") {
          throw new TeamPassError("Tempo esgotado ao contatar o TeamPass.", { code: "timeout" });
        }
        throw new TeamPassError("Não foi possível conectar ao TeamPass (rede, certificado ou permissão de acesso ao site).", {
          code: "network"
        });
      } finally {
        clearTimeout(timer);
      }
      const text = await response.text();
      const data = parseLenientJson(text);
      if (!response.ok) {
        const detail = String(data && (data.error_message || data.error || data.message) || response.statusText || "");
        const status2 = response.status;
        throw new TeamPassError(`TeamPass respondeu ${status2}${detail ? `: ${detail}` : ""}`, {
          status: status2,
          code: classifyError(path, status2, detail),
          detail
        });
      }
      if (data && typeof data === "object" && !Array.isArray(data) && data.error) {
        const detail = String(data.error === true ? data.error_message || "erro" : data.error);
        throw new TeamPassError(`TeamPass: ${detail}`, { status: response.status, code: "api", detail });
      }
      if (text && data === null) {
        const snippet = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);
        throw new TeamPassError(`Resposta inválida do TeamPass (não é JSON): ${snippet}`, { code: "format", detail: snippet });
      }
      return data;
    }
    async authorize({ login: login2, password, apikey }) {
      const data = await this.call("authorize", { method: "POST", body: { login: login2, password, apikey } });
      const token = data?.token;
      if (!token) throw new TeamPassError("O TeamPass não retornou um token de sessão.", { code: "auth" });
      return token;
    }
    // Árvore de pastas (id, title, isVisible, childrens) achatada com caminho e nível.
    async listFolders(token) {
      return flattenFolders(toList(await this.call("folder/listFolders", { token })));
    }
    async itemsInFolders(token, folderIds) {
      const result = [];
      for (let i = 0; i < folderIds.length; i += 50) {
        const chunk = folderIds.slice(i, i + 50);
        const data = await this.call("item/inFolders", { token, params: { folders: JSON.stringify(chunk) } });
        result.push(...toList(data));
      }
      return result;
    }
    async getItem(token, id) {
      const list = toList(await this.call("item/get", { token, params: { id: String(id) } }));
      const raw = list.find((r) => Number(r.id) === Number(id)) ?? list[0];
      if (!raw) throw new TeamPassError("Item não encontrado ou sem permissão.", { status: 404, code: "notfound" });
      return raw;
    }
    async findByUrl(token, pageUrl) {
      return toList(await this.call("item/findByUrl", { token, params: { url: pageUrl } }));
    }
    // TeamPass exige todos os campos, mesmo vazios. JSON no corpo evita o
    // "escape" que a API aplica a parâmetros de query string (quebraria senhas).
    async createItem(token, item) {
      const body = {
        label: String(item.label ?? "").trim(),
        folder_id: Number(item.folderId),
        password: String(item.password ?? ""),
        description: String(item.description ?? ""),
        login: String(item.login ?? ""),
        email: String(item.email ?? ""),
        url: String(item.url ?? ""),
        tags: String(item.tags ?? ""),
        anyone_can_modify: item.anyoneCanModify ? "1" : "0",
        icon: ""
      };
      const data = await this.call("item/create", { method: "POST", token, body });
      return { id: Number(data?.newId ?? data?.id ?? 0) || null };
    }
    // Disponível a partir do TeamPass 3.1.7. PUT: a 3.1.7 aceita PUT ou POST, a 3.2 só PUT.
    async updateItem(token, id, fields) {
      const body = { id: Number(id) };
      const map = { label: "label", password: "password", description: "description", login: "login", email: "email", url: "url", tags: "tags", folderId: "folder_id" };
      for (const [key, apiKey] of Object.entries(map)) {
        if (fields[key] !== void 0) body[apiKey] = key === "folderId" ? Number(fields[key]) : String(fields[key]);
      }
      try {
        return await this.call("item/update", { method: "PUT", token, body });
      } catch (err) {
        const methodRejected = err instanceof TeamPassError && /method .*not supported/i.test(err.detail || "");
        if (err instanceof TeamPassError && (err.code === "unsupported" || err.code === "forbidden" || err.status === 500 || methodRejected)) {
          throw new TeamPassError(
            "Este servidor TeamPass não permite atualizar itens pela API (recurso disponível a partir da versão 3.1.7) ou seu usuário não tem essa permissão. Edite o item no TeamPass.",
            { status: err.status, code: "update-unsupported", detail: err.detail }
          );
        }
        throw err;
      }
    }
    // Lista todos os itens acessíveis (sem senhas), com o caminho da pasta.
    async allItems(token, folders2) {
      const list = folders2 ?? await this.listFolders(token);
      const visible = list.filter((f) => f.visible);
      if (!visible.length) return [];
      const paths = new Map(list.map((f) => [f.id, f.path]));
      const raw = await this.itemsInFolders(token, visible.map((f) => f.id));
      const seen = /* @__PURE__ */ new Set();
      return raw.map((r) => {
        const item = normalizeItem(r);
        if (item.folderId && paths.has(item.folderId)) item.folder = paths.get(item.folderId);
        return item;
      }).filter((item) => item.id && !seen.has(item.id) && seen.add(item.id));
    }
    // Itens para a página atual: usa findByUrl quando disponível; senão filtra localmente.
    async itemsForUrl(token, pageUrl, { loadAll } = {}) {
      try {
        const found = (await this.findByUrl(token, searchTermFor(pageUrl))).map(normalizeItem).filter((i) => i.id);
        return sortByCloseness(pageUrl, found.filter((i) => hostMatches(pageUrl, i.url)));
      } catch (err) {
        if (!(err instanceof TeamPassError) || !["unsupported", "forbidden", "http", "api"].includes(err.code)) throw err;
      }
      const all = loadAll ? await loadAll() : await this.allItems(token);
      return sortByCloseness(pageUrl, all.filter((i) => hostMatches(pageUrl, i.url)));
    }
  };
  function classifyError(path, status2, detail) {
    if (path === "authorize" && (status2 === 401 || status2 === 403)) return "auth";
    if (/^access denied\d*$/i.test(detail.trim()) || /token|jwt|expired/i.test(detail)) return "auth";
    if (/not allowed|forbidden/i.test(detail) || status2 === 403) return "forbidden";
    if (/mandatory|expected parameters|not valid|too low|too long|already exists|empty password/i.test(detail)) return "invalid";
    if (status2 === 401) return "forbidden";
    if (status2 === 404 || status2 === 405 || status2 === 501) return "unsupported";
    return "http";
  }
  function flattenFolders(tree, parentPath = "", level = 0, out = []) {
    for (const node of tree || []) {
      const id = Number(node.id ?? node.ID);
      if (!Number.isFinite(id) || id <= 0) continue;
      const title = decodeEntities(String(node.title ?? node.label ?? id));
      const path = parentPath ? `${parentPath} / ${title}` : title;
      out.push({ id, title, path, level, visible: node.isVisible !== false });
      const children = node.childrens ?? node.children ?? [];
      if (Array.isArray(children) && children.length) flattenFolders(children, path, level + 1, out);
    }
    return out;
  }
  function decodeEntities(value) {
    return value.replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }

  // src/background/index.js
  var SESSION_KEY = "tpSession";
  var KEEP_KEY = "tpKeep";
  var RENEW_BEFORE_MS = 6e4;
  var PENDING_PREFIX = "pending:";
  var USED_PREFIX = "used:";
  var USED_TTL_MS = 10 * 6e4;
  var LOCK_ALARM = "teampass-autolock";
  var CLIPBOARD_ALARM = "teampass-clear-clipboard";
  var CLIPBOARD_KEY = "tpClipboardClearAt";
  var CLIPBOARD_CLEAR_MS = 3e4;
  var CACHE_TTL_MS = 6e4;
  var PENDING_TTL_MS = 3 * 6e4;
  var KEY_LOOKUP_LIMIT = 5;
  var DEFAULT_TOKEN_LIFETIME_MS = 60 * 6e4;
  var CONTENT_SCRIPT_ID = "teampass-page-integration";
  var PAGE_ORIGINS = ["https://*/*", "http://*/*"];
  var cache = null;
  var UserError = class extends Error {
    constructor(message, code = "user", extra = {}) {
      super(message);
      this.code = code;
      Object.assign(this, extra);
    }
  };
  async function readSession() {
    const { [SESSION_KEY]: session } = await browser_default.storage.session.get(SESSION_KEY);
    if (!session) return null;
    if (Date.now() >= session.lockAt) {
      if (session.keepAlive) return reauthenticate();
      await lock();
      return null;
    }
    return session;
  }
  async function touch(session) {
    if (session.keepAlive) {
      session.lockAt = Math.max(Date.now() + 3e4, session.tokenExpiresAt - RENEW_BEFORE_MS);
    } else {
      const settings = await getSettings();
      const idleMs = Math.max(1, Number(settings.autoLockMinutes) || 15) * 6e4;
      session.lockAt = Math.min(Date.now() + idleMs, session.tokenExpiresAt);
    }
    await browser_default.storage.session.set({ [SESSION_KEY]: session });
    await browser_default.alarms.create(LOCK_ALARM, { when: session.lockAt });
  }
  async function startSession({ serverUrl, login: user, password, apiKey, keepAlive }) {
    const client = new TeamPassClient({ baseUrl: serverUrl });
    const token = await client.authorize({ login: user, password, apikey: apiKey });
    const tokenExpiresAt = decodeJwtExpiry(token) ?? Date.now() + DEFAULT_TOKEN_LIFETIME_MS;
    const session = { token, serverUrl, login: user, tokenExpiresAt, lockAt: tokenExpiresAt, keepAlive: Boolean(keepAlive) };
    if (keepAlive) await browser_default.storage.session.set({ [KEEP_KEY]: { login: user, password } });
    else await browser_default.storage.session.remove(KEEP_KEY);
    await touch(session);
    invalidate();
    return session;
  }
  var renewing = null;
  function reauthenticate() {
    renewing ??= (async () => {
      try {
        const { [KEEP_KEY]: keep } = await browser_default.storage.session.get(KEEP_KEY);
        const settings = await getSettings();
        if (!keep || !settings.keepAlive || !settings.serverUrl || !settings.apiKey) {
          await lock();
          return null;
        }
        return await startSession({
          serverUrl: normalizeServerUrl(settings.serverUrl),
          login: keep.login,
          password: keep.password,
          apiKey: settings.apiKey,
          keepAlive: true
        });
      } catch (err) {
        if (err instanceof TeamPassError && err.code === "auth") {
          await lock();
          return null;
        }
        throw err;
      } finally {
        renewing = null;
      }
    })();
    return renewing;
  }
  async function lock() {
    cache = null;
    const all = await browser_default.storage.session.get(null);
    await browser_default.storage.session.remove([SESSION_KEY, KEEP_KEY, ...Object.keys(all).filter((k) => k.startsWith(PENDING_PREFIX) || k.startsWith(USED_PREFIX))]);
    await browser_default.alarms.clear(LOCK_ALARM);
    await browser_default.action.setBadgeText({ text: "" });
  }
  async function requireSession() {
    const session = await readSession();
    if (!session) throw new UserError("Sessão bloqueada. Entre novamente.", "locked");
    await touch(session);
    return session;
  }
  async function withClient(fn) {
    let session = await requireSession();
    const client = new TeamPassClient({ baseUrl: session.serverUrl });
    try {
      try {
        return await fn(client, session.token, session);
      } catch (err) {
        if (!(err instanceof TeamPassError && err.code === "auth" && session.keepAlive)) throw err;
        session = await reauthenticate();
        if (!session) throw err;
        return await fn(client, session.token, session);
      }
    } catch (err) {
      if (err instanceof TeamPassError && err.code === "auth") {
        await lock();
        throw new UserError("A sessão no TeamPass expirou. Entre novamente.", "locked");
      }
      if (err instanceof TeamPassError && err.code === "forbidden") {
        throw new UserError(`O TeamPass recusou a operação (sem permissão): ${err.detail || err.message}`, "forbidden");
      }
      throw err;
    }
  }
  async function hasHostPermission(serverUrl) {
    return browser_default.permissions.contains({ origins: [originPattern(serverUrl)] });
  }
  function itemWebUrl(serverUrl, item) {
    const url = new URL(`${serverUrl}/index.php`);
    url.searchParams.set("page", "items");
    if (item.folderId) url.searchParams.set("group", String(item.folderId));
    url.searchParams.set("id", String(item.id));
    return url.toString();
  }
  async function loadData(client, token, { force = false } = {}) {
    if (!force && cache && cache.token === token && Date.now() - cache.at < CACHE_TTL_MS) return cache;
    const folders2 = await client.listFolders(token);
    const items = await client.allItems(token, folders2);
    cache = { at: Date.now(), token, folders: folders2, items };
    return cache;
  }
  function invalidate() {
    cache = null;
  }
  async function status() {
    const settings = await getSettings();
    const session = await readSession();
    let permission = false;
    if (settings.serverUrl) {
      try {
        permission = await hasHostPermission(normalizeServerUrl(settings.serverUrl));
      } catch {
        permission = false;
      }
    }
    return {
      configured: Boolean(settings.serverUrl && settings.apiKey),
      permission,
      unlocked: Boolean(session),
      login: session?.login || settings.login,
      serverUrl: settings.serverUrl,
      lockAt: session?.lockAt ?? null,
      keepAlive: Boolean(session?.keepAlive),
      pageIntegration: Boolean(settings.pageIntegration)
    };
  }
  async function login({ login: user, password }) {
    const settings = await getSettings();
    if (!settings.serverUrl || !settings.apiKey) {
      throw new UserError("Configure a URL do TeamPass e a chave de API nas opções.", "config");
    }
    if (!user || !password) throw new UserError("Informe usuário e senha.");
    const serverUrl = normalizeServerUrl(settings.serverUrl);
    if (!await hasHostPermission(serverUrl)) {
      throw new UserError("A extensão ainda não tem permissão para acessar o servidor TeamPass. Abra as opções e conceda o acesso.", "permission");
    }
    try {
      await startSession({ serverUrl, login: user, password, apiKey: settings.apiKey, keepAlive: settings.keepAlive });
    } catch (err) {
      if (err instanceof TeamPassError && err.code === "auth") throw new UserError(describeAuthFailure(err.detail), "auth");
      if (err instanceof TeamPassError && err.status === 404 && /api usage is not allowed/i.test(err.detail)) {
        throw new UserError("A API está desativada no TeamPass (Administração → API).", "config");
      }
      throw err;
    }
    await browser_default.storage.local.set({ login: user });
    return status();
  }
  async function folders() {
    return withClient(async (client, token) => {
      const data = await loadData(client, token);
      const counts = /* @__PURE__ */ new Map();
      for (const item of data.items) counts.set(item.folderId, (counts.get(item.folderId) || 0) + 1);
      return data.folders.map((f) => ({ ...f, count: counts.get(f.id) || 0 }));
    });
  }
  async function itemsInFolder({ folderId }) {
    return withClient(async (client, token) => {
      const data = await loadData(client, token);
      return data.items.filter((i) => i.folderId === Number(folderId)).sort((a, b) => a.label.localeCompare(b.label));
    });
  }
  async function itemsForUrl({ url, tabId }) {
    if (!url || !isInjectableUrl(url)) return [];
    const items = await withClient(
      (client, token) => client.itemsForUrl(token, url, { loadAll: async () => (await loadData(client, token)).items })
    );
    if (Number.isInteger(tabId)) await updateBadge(tabId, items.length);
    return items;
  }
  async function siteItems({ url, tabId }) {
    const items = await itemsForUrl({ url, tabId });
    if (!items.length) return items;
    return withClient(async (client, token) => {
      const known = cache && cache.token === token ? new Map(cache.items.map((i) => [i.id, i.hasPrivateKey])) : /* @__PURE__ */ new Map();
      return Promise.all(
        items.map(async (item, index) => {
          if (item.hasPrivateKey) return item;
          if (known.has(item.id)) return { ...item, hasPrivateKey: known.get(item.id) };
          if (index >= KEY_LOOKUP_LIMIT) return item;
          try {
            return { ...item, hasPrivateKey: privateKeyOf(await client.getItem(token, item.id)) !== "" };
          } catch (err) {
            if (err instanceof TeamPassError && err.code === "auth") throw err;
            return item;
          }
        })
      );
    });
  }
  async function search({ query }) {
    return withClient(async (client, token) => searchItems((await loadData(client, token)).items, query));
  }
  async function getItem({ id }) {
    return withClient(async (client, token, session) => {
      const raw = await client.getItem(token, id);
      const item = normalizeItem(raw);
      const known = cache?.items.find((i) => i.id === item.id);
      if (known?.folder) item.folder = known.folder;
      return { ...item, password: secretOf(raw), fields: customFieldsOf(raw), webUrl: itemWebUrl(session.serverUrl, item) };
    });
  }
  async function getSecret({ id, field, tabId }) {
    return withClient(async (client, token) => {
      const raw = await client.getItem(token, id);
      if (field === "password") {
        await rememberUsed(tabId, id, "copy");
        return secretOf(raw);
      }
      if (field === "login") return normalizeItem(raw).login;
      if (field === "privateKey") {
        const key = privateKeyOf(raw);
        if (!key) throw new UserError("Este item não tem chave privada cadastrada.", "nokey");
        return key;
      }
      throw new UserError("Campo inválido.");
    });
  }
  function validateItem(item, { partial = false } = {}) {
    if (!partial || item.label !== void 0) {
      if (!String(item.label ?? "").trim()) throw new UserError("Informe o nome do item.", "invalid");
    }
    if (!partial || item.folderId !== void 0) {
      if (!Number(item.folderId)) throw new UserError("Escolha a pasta.", "invalid");
    }
    if (!partial || item.password !== void 0) {
      if (!String(item.password ?? "")) throw new UserError("A senha não pode ficar vazia.", "invalid");
    }
  }
  function explainSaveError(err) {
    if (err instanceof TeamPassError && (err.code === "invalid" || err.code === "api")) {
      const d = err.detail || err.message;
      if (/too low/i.test(d)) return new UserError("A senha não atende à complexidade exigida pela pasta. Gere uma senha mais forte.", "invalid");
      if (/already exists/i.test(d)) return new UserError("Já existe um item com esse nome nessa pasta.", "invalid");
      if (/not allowed in this folder/i.test(d)) return new UserError("Você não tem permissão para criar itens nessa pasta.", "forbidden");
      return new UserError(`O TeamPass recusou os dados: ${d}`, "invalid");
    }
    return err;
  }
  async function createItem({ item }) {
    validateItem(item);
    return withClient(async (client, token, session) => {
      try {
        const { id } = await client.createItem(token, item);
        await browser_default.storage.local.set({ lastFolderId: Number(item.folderId) });
        invalidate();
        return { id, webUrl: id ? itemWebUrl(session.serverUrl, { id, folderId: Number(item.folderId) }) : null };
      } catch (err) {
        if (err instanceof TeamPassError && err.code === "forbidden") {
          throw new UserError("Seu usuário não tem permissão de criação na API do TeamPass (ou nessa pasta).", "forbidden");
        }
        throw explainSaveError(err);
      }
    });
  }
  async function updateItem({ id, fields }) {
    validateItem(fields, { partial: true });
    return withClient(async (client, token, session) => {
      try {
        await client.updateItem(token, id, fields);
        invalidate();
        return { id };
      } catch (err) {
        if (err instanceof TeamPassError && err.code === "update-unsupported") {
          const known = cache?.items.find((i) => i.id === Number(id)) || { id, folderId: fields.folderId };
          throw new UserError(err.message, "update-unsupported", { webUrl: itemWebUrl(session.serverUrl, known) });
        }
        throw explainSaveError(err);
      }
    });
  }
  async function fill({ tabId, id, confirmed = false }) {
    const tab = await browser_default.tabs.get(tabId);
    if (!tab?.url || !isInjectableUrl(tab.url)) {
      throw new UserError("Esta página não permite preenchimento automático.", "page");
    }
    return withClient(async (client, token) => {
      const raw = await client.getItem(token, id);
      const item = normalizeItem(raw);
      const warnings = [];
      if (!isSecurePageUrl(tab.url)) warnings.push("A página não usa HTTPS: a senha pode trafegar sem criptografia.");
      if (item.url && !hostMatches(tab.url, item.url)) {
        warnings.push(`O site atual não corresponde à URL cadastrada no item (${item.url}).`);
      }
      if (warnings.length && !confirmed) return { needsConfirm: true, warnings };
      const [result] = await browser_default.scripting.executeScript({
        target: { tabId },
        func: fillCredentials,
        args: [item.login, secretOf(raw)]
      });
      const filled = result?.result || { user: false, password: false };
      if (!filled.user && !filled.password) throw new UserError("Nenhum campo de login encontrado nesta página.", "nofields");
      await rememberUsed(tabId, id, "fill");
      return { filled };
    });
  }
  async function updateBadge(tabId, count) {
    try {
      await browser_default.action.setBadgeBackgroundColor({ tabId, color: "#0277bd" });
      await browser_default.action.setBadgeText({ tabId, text: count ? String(count) : "" });
    } catch {
    }
  }
  async function syncContentScripts() {
    const settings = await getSettings();
    const granted = await browser_default.permissions.contains({ origins: PAGE_ORIGINS });
    const wanted = Boolean(settings.pageIntegration) && granted;
    const registered = await browser_default.scripting.getRegisteredContentScripts({ ids: [CONTENT_SCRIPT_ID] });
    if (wanted && !registered.length) {
      await browser_default.scripting.registerContentScripts([
        { id: CONTENT_SCRIPT_ID, matches: PAGE_ORIGINS, js: ["/content.js"], runAt: "document_idle", allFrames: false }
      ]);
    } else if (!wanted && registered.length) {
      await browser_default.scripting.unregisterContentScripts({ ids: [CONTENT_SCRIPT_ID] });
    }
    return { enabled: wanted };
  }
  async function pageItems(pageUrl) {
    const session = await readSession();
    if (!session) return { unlocked: false, items: [] };
    const items = await itemsForUrl({ url: pageUrl });
    return { unlocked: true, items: items.map(({ id, label, login: login2 }) => ({ id, label, login: login2 })) };
  }
  var pendingKey = (tabId) => `${PENDING_PREFIX}${tabId}`;
  async function readPending(tabId) {
    const key = pendingKey(tabId);
    const { [key]: pending } = await browser_default.storage.session.get(key);
    if (!pending) return null;
    if (Date.now() - pending.at > PENDING_TTL_MS) {
      await browser_default.storage.session.remove(key);
      return null;
    }
    return pending;
  }
  var usedKey = (tabId) => `${USED_PREFIX}${tabId}`;
  async function rememberUsed(tabId, id, how) {
    if (!Number.isInteger(tabId)) return;
    const tab = await browser_default.tabs.get(tabId).catch(() => null);
    const host = hostOf(tab?.url);
    if (host) await browser_default.storage.session.set({ [usedKey(tabId)]: { id: Number(id), how, host, at: Date.now() } });
  }
  async function readUsed(tabId, pageUrl) {
    const { [usedKey(tabId)]: used } = await browser_default.storage.session.get(usedKey(tabId));
    if (!used || Date.now() - used.at > USED_TTL_MS || used.host !== hostOf(pageUrl)) return null;
    return used;
  }
  async function capture(sender, { username, password }) {
    if (!password || !sender.tab) return { stored: false };
    if (!await readSession()) return { stored: false, reason: "locked" };
    const url = sender.url || sender.tab.url;
    const used = await readUsed(sender.tab.id, url);
    const { kind, target } = await withClient(
      async (client, token) => decideCapture({
        url,
        username,
        password,
        used,
        matches: await client.itemsForUrl(token, url, { loadAll: async () => (await loadData(client, token)).items }),
        readItem: async (id) => {
          try {
            const raw = await client.getItem(token, id);
            return { ...normalizeItem(raw), password: secretOf(raw) };
          } catch (err) {
            if (err instanceof TeamPassError && ["auth", "network", "timeout"].includes(err.code)) throw err;
            return null;
          }
        }
      })
    );
    if (kind === "known") return { stored: false, reason: "known" };
    const pending = {
      kind,
      url,
      host: hostOf(url),
      username: username || "",
      password,
      itemId: target?.id ?? null,
      itemLabel: target?.label ?? "",
      at: Date.now()
    };
    await browser_default.storage.session.set({ [pendingKey(sender.tab.id)]: pending });
    notifyPending(sender.tab.id);
    return { stored: true };
  }
  function notifyPending(tabId) {
    for (const delay of [0, 1500, 4e3]) {
      setTimeout(() => browser_default.tabs.sendMessage(tabId, { type: "cs:showPending" }, { frameId: 0 }).catch(() => {
      }), delay);
    }
  }
  async function pendingForPage(sender) {
    const pending = await readPending(sender.tab.id);
    if (!pending || !hostMatches(sender.url || sender.tab.url, pending.url)) return null;
    const { lastFolderId } = await browser_default.storage.local.get("lastFolderId");
    let folderList = [];
    if (pending.kind === "new") {
      folderList = (await folders()).filter((f) => f.visible).map(({ id, path }) => ({ id, path }));
    }
    const { password, ...safe } = pending;
    return { ...safe, folders: folderList, lastFolderId: lastFolderId ?? null };
  }
  async function resolvePending(sender, { action, label, folderId }) {
    const key = pendingKey(sender.tab.id);
    const pending = await readPending(sender.tab.id);
    if (!pending) throw new UserError("A credencial capturada expirou.", "expired");
    if (action === "dismiss") {
      await browser_default.storage.session.remove(key);
      return { done: true };
    }
    try {
      let result;
      if (action === "save" && pending.kind === "new") {
        result = await createItem({
          item: {
            label: label || pending.host,
            folderId,
            login: pending.username,
            password: pending.password,
            url: new URL(pending.url).origin,
            description: ""
          }
        });
      } else if (action === "update" && pending.kind === "update") {
        result = await updateItem({ id: pending.itemId, fields: { password: pending.password } });
      } else {
        throw new UserError("Ação inválida.");
      }
      await browser_default.storage.session.remove(key);
      return { done: true, ...result };
    } catch (err) {
      if (err.code === "update-unsupported") await browser_default.storage.session.remove(key);
      throw err;
    }
  }
  async function contentFill(sender, { id }) {
    const pageUrl = sender.url || sender.tab?.url;
    if (!isSecurePageUrl(pageUrl)) {
      throw new UserError("Página sem HTTPS: use o botão da extensão para preencher, com confirmação.", "insecure");
    }
    return withClient(async (client, token) => {
      const raw = await client.getItem(token, id);
      const item = normalizeItem(raw);
      if (!item.url || !hostMatches(pageUrl, item.url)) {
        throw new UserError("Esta credencial não pertence a este site.", "mismatch");
      }
      await rememberUsed(sender.tab?.id, id, "fill");
      return { login: item.login, password: secretOf(raw) };
    });
  }
  async function scheduleClipboardClear() {
    const at = Date.now() + CLIPBOARD_CLEAR_MS;
    await browser_default.storage.session.set({ [CLIPBOARD_KEY]: at });
    await browser_default.alarms.create(CLIPBOARD_ALARM, { when: at + 1e3 });
    setTimeout(() => clearClipboardIfDue().catch(() => {
    }), CLIPBOARD_CLEAR_MS);
    return true;
  }
  var clearing = null;
  function clearClipboardIfDue() {
    clearing ??= (async () => {
      const { [CLIPBOARD_KEY]: at } = await browser_default.storage.session.get(CLIPBOARD_KEY);
      if (!at || Date.now() < at - 50) return;
      await writeEmptyClipboard();
      const { [CLIPBOARD_KEY]: latest } = await browser_default.storage.session.get(CLIPBOARD_KEY);
      if (latest !== at) return;
      await browser_default.storage.session.remove(CLIPBOARD_KEY);
      await browser_default.alarms.clear(CLIPBOARD_ALARM);
    })().finally(() => {
      clearing = null;
    });
    return clearing;
  }
  async function writeEmptyClipboard() {
    if (false) {
      await navigator.clipboard.writeText("");
      return;
    }
    const { offscreen } = globalThis.chrome;
    if (!await offscreen.hasDocument()) {
      await offscreen.createDocument({
        url: "offscreen/offscreen.html",
        reasons: ["CLIPBOARD"],
        justification: "Limpar a senha ou chave copiada da área de transferência."
      });
    }
    try {
      const result = await browser_default.runtime.sendMessage({ type: "offscreen:clearClipboard" });
      if (!result?.ok) throw new Error("A área de transferência não foi limpa.");
    } finally {
      await offscreen.closeDocument();
    }
  }
  var pageHandlers = {
    status,
    login,
    logout: async () => {
      await lock();
      return status();
    },
    folders,
    itemsInFolder,
    itemsForUrl: siteItems,
    search,
    getItem,
    getSecret,
    createItem,
    updateItem,
    fill,
    syncContentScripts,
    scheduleClipboardClear,
    refresh: async () => {
      invalidate();
      return true;
    }
  };
  var contentHandlers = {
    "cs:items": (msg, sender) => pageItems(sender.url || sender.tab.url),
    "cs:fill": (msg, sender) => contentFill(sender, msg),
    "cs:capture": (msg, sender) => capture(sender, msg),
    "cs:pending": (msg, sender) => pendingForPage(sender),
    "cs:resolve": (msg, sender) => resolvePending(sender, msg)
  };
  function respond(promise) {
    return Promise.resolve(promise).then(
      (data) => ({ ok: true, data }),
      (err) => ({
        ok: false,
        error: { message: err?.message || String(err), code: err?.code || "error", webUrl: err?.webUrl }
      })
    );
  }
  browser_default.runtime.onMessage.addListener((message, sender) => {
    if (sender.id !== browser_default.runtime.id || typeof message?.type !== "string") return void 0;
    const fromExtensionPage = typeof sender.url === "string" && sender.url.startsWith(browser_default.runtime.getURL(""));
    if (fromExtensionPage) {
      const handler = pageHandlers[message.type];
      return handler ? respond(handler(message)) : void 0;
    }
    if (sender.tab && Number.isInteger(sender.tab.id)) {
      const handler = contentHandlers[message.type];
      return handler ? respond(handler(message, sender)) : void 0;
    }
    return void 0;
  });
  browser_default.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === CLIPBOARD_ALARM) {
      await clearClipboardIfDue();
      return;
    }
    if (alarm.name !== LOCK_ALARM) return;
    const { [SESSION_KEY]: session } = await browser_default.storage.session.get(SESSION_KEY);
    if (session && Date.now() < session.lockAt - 1e3) {
      await browser_default.alarms.create(LOCK_ALARM, { when: session.lockAt });
    } else if (session?.keepAlive) {
      await reauthenticate().catch(() => browser_default.alarms.create(LOCK_ALARM, { when: Date.now() + 6e4 }));
    } else {
      await lock();
    }
  });
  browser_default.tabs.onRemoved.addListener((tabId) => browser_default.storage.session.remove([pendingKey(tabId), usedKey(tabId)]));
  browser_default.permissions.onRemoved.addListener(() => syncContentScripts().catch(() => {
  }));
  browser_default.runtime.onInstalled.addListener(async ({ reason }) => {
    if (reason === "install") {
      const settings = await getSettings();
      if (!settings.serverUrl || !settings.apiKey) await browser_default.runtime.openOptionsPage();
    }
  });
  syncContentScripts().catch(() => {
  });
})();
