/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! images/edit.svg */ \"./src/images/edit.svg\"), __webpack_require__.b);\nvar ___CSS_LOADER_URL_IMPORT_1___ = new URL(/* asset import */ __webpack_require__(/*! images/trash.png */ \"./src/images/trash.png\"), __webpack_require__.b);\nvar ___CSS_LOADER_URL_IMPORT_2___ = new URL(/* asset import */ __webpack_require__(/*! images/dropDown.png */ \"./src/images/dropDown.png\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\nvar ___CSS_LOADER_URL_REPLACEMENT_1___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_1___);\nvar ___CSS_LOADER_URL_REPLACEMENT_2___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_2___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `\nbody {\n  margin: 0;\n  padding: 0;\n  display: flex;\n  background-color: rgb(188, 188, 188);\n  font-family: 'Roboto Condensed', Helvetica, sans-serif;\n  color: rgb(80, 80, 80);\n  font-weight: 900;\n  height: 100vh;\n  width: 100vw;\n}\n\n#rightSide{\n  width: 80%;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n\n#sideBar{\n  color: white;\n  width: 20%;\n  background-color: rgb(33, 162, 255);\n  padding: 20px;\n  gap: 20px;\n}\n\n#sideBar li{\n  padding: 10px;\n  font-size: 20px;\n}\n\n#sidebar h1{\n  font-size: 100px;\n}\n\n#content {\n    padding: 15%;\n    padding-top: 5%;\n    display: flex;\n    flex-direction: column;\n    flex: 1;\n    overflow: auto;\n    gap: 50px;\n    background-color: rgb(216, 226, 241);\n}\n\n.project{\n  padding: 40px;\n  border-radius: 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  background-color: rgb(255, 188, 126);\n  box-shadow: 1px 6px 10px rgba(0, 0, 0, 0.208); /* cast shadow downward */\n}\n\n#myTitle{\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.project #myDescr{\n  height: 5px;\n  padding: 0px;\n}\n\n.project h1{\n  font-size: 30px;\n}\n\n.subtask h1{\n  font-size: 15px;\n}\n\n.project h2{\n  font-size: 12px;\n}\n\nbutton{\n  width: 20px;\n  height: 20px;\n  border-radius: 10px;\n  appearance: none;       /* removes default OS styling */\n  -webkit-appearance: none; /* Safari & Chrome */\n  border: none;          /* removes borders */\n  cursor: pointer;\n}\n\n#editButton{\n  background: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) no-repeat center center, rgb(210, 254, 254);\n  background-size: 70% auto; /* scale the image smaller than the button */\n  \n}\n\n#deleteTask{\n  background: url(${___CSS_LOADER_URL_REPLACEMENT_1___}) no-repeat center center, rgb(210, 254, 254);\n  background-size: 80% auto; /* scale the image smaller than the button */\n}\n\n#addTaskDiv{\n  display: flex;\n  flex-direction: column;\n}\n\n#dropDownDiv{\n  display: flex;\n  align-items: center;\n}\n\n#dropDown{\n  background: url(${___CSS_LOADER_URL_REPLACEMENT_2___}) no-repeat center center;\n  background-size: 100% auto; /* scale the image smaller than the button */\n  width: 30px;\n  height: 30px;\n}\n\n#addTask{\n  width: 200px;\n  font-size: 15px;\n  background: none;\n  color: rgb(70, 58, 22);\n  border: none;\n  font-style: italic;\n}\n\n#notesButton{\n  font-family: \"Roboto Condensed\";\n  width: 50px;\n  background-color: rgb(210, 254, 254);\n  text-align: center;\n\n}\n\n#nav{\n  background-color: rgb(255, 255, 255);\n  height: 150px;\n  box-shadow: 3px 6px 6px rgba(0, 0, 0, 0.208); /* cast shadow downward */\n  z-index: 1;\n}\n\n#profile_picture{\n  width: 60px;\n  height: 60px;\n  border-radius: 50px;\n}\n\n#topNav{\n  display: flex;\n  padding-left: 2%;\n  padding-right: 2%;\n  gap: 2%;\n  align-items: center;\n}\n\nlabel{\n  display: flex;\n  align-items: center;\n  gap: 1%;\n}\n\n#name{\n  margin-left: auto;\n  font-size: 25px;\n  display: flex;\n  align-items: center;\n}\n\n#searchIcon{\n  height: 20px;\n  width: 20px;\n}\n\n#bottomNav{\n  display: flex;\n  padding-left: 2%;\n  padding-right: 2%;\n  gap: 2%;\n  align-items: center;\n}\n\n#newProj{\n  font-family: 'Roboto Condensed', Helvetica, sans-serif;\n  width: 150px;\n  height: auto;\n  background-color: rgb(33, 162, 255);\n  margin-left: auto;\n  padding: 1%;\n  font-size: 20px;\n  color: white;\n  border-radius: 25px;\n}\n\n#dashInfo{\n  gap: 3%;\n  display: flex;\n  font-family: sans-serif;\n  font-size: 15px;\n}\n\n#completed{\n  color: rgb(135, 181, 135);\n}\n\n#notCompleted{\n  color: rgb(254, 163, 163);\n}\n\n#navButtons{\n  margin-left: auto;\n}\n\n#profile{\n  width: 20px;\n  margin-left: auto;\n  height: 20px;\n}\n\n#welcome{\n  font-size: 25px;\n}\n\n#search{\n  border-radius: 20px;\n  background-color: rgb(216, 226, 241);\n  height: 40px;\n  width: 500px;\n}\n\n.subtask{\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 1%;\n  background-color: rgb(255, 255, 255);\n  border: 5px solid rgb(255, 255, 255);\n  border-radius: 10px;\n  padding-left: 20px;\n  font-size: 10px;\n  color: rgb(119, 119, 119);\n  font-weight: 900;\n  box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.208); /* cast shadow downward */\n}\n\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://to_do_list/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://to_do_list/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js":
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://to_do_list/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://to_do_list/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://to_do_list/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://to_do_list/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://to_do_list/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://to_do_list/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://to_do_list/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://to_do_list/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/DOM_Editor.js":
/*!***************************!*\
  !*** ./src/DOM_Editor.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TaskObjects.js */ \"./src/TaskObjects.js\");\n/* harmony import */ var _JSONEditor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./JSONEditor.js */ \"./src/JSONEditor.js\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n\n\n\n\nclass DOM_Editor{\n    constructor(){\n        this.taskMap  = new WeakMap();\n        this.noteMap = new WeakMap();\n        this.popupForm = document.getElementById(\"popupForm\");\n        this.taskForm = popupForm.querySelector('#taskForm');\n\n        this.newProjectButton = document.getElementById(\"newProj\");\n\n        console.log(\"working\");\n\n        this.newProjectButton.addEventListener('click', () => {\n            this.newProject();\n        });\n\n        this.initialize();\n        \n    }\n\n    initialize(){\n        let myProjects = _JSONEditor_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].read();\n        this.populateProjects(myProjects, null);\n    }\n\n    populateProjects(myProjects, parentDiv){\n        for(let i = 0; i < myProjects.length; i++){\n            let taskItem = myProjects[i];\n            let div;\n            if(!parentDiv){\n                let loadedProject = _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].makeProject(taskItem.id);\n                div = this.publishProject(loadedProject, taskItem.title, taskItem.description, taskItem.notes);\n            }\n            else{\n                let parentTask = this.taskMap.get(parentDiv);\n                let loadedTask = _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].makeSubtask(parentTask, taskItem.id);\n                div = this.publishTask(loadedTask, parentDiv, taskItem.title, taskItem.description, taskItem.notes);\n            }\n\n            this.populateProjects(taskItem.subtasks, div);\n        }\n    }\n\n    \n\n    newProject(){\n        console.log(\"NEW PROJECT\");\n        let loadedProject = _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].makeProject();\n        this.popupForm.showModal();\n        let notes = [];\n\n        this.handleSubmit = (event) => {\n            console.log('handleSubmit called with:', event);\n            event.preventDefault();\n            this.publishProject(loadedProject, \n                this.taskForm.querySelector(\"#title\").value,\n                this.taskForm.querySelector(\"#descr\").value, \n                notes);\n            this.taskForm.removeEventListener('submit', this.handleSubmit);\n        };\n\n        this.taskForm.addEventListener('submit', this.handleSubmit);\n    }\n\n    newSubtask(parentDiv){\n        let parentTask = this.taskMap.get(parentDiv);\n        let loadedTask = _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].makeSubtask(parentTask);\n        this.popupForm.showModal();\n        let notes = [];\n\n        this.handleSubmit = (event) => {\n            event.preventDefault();\n            this.publishTask(loadedTask, parentDiv, \n                this.taskForm.querySelector(\"#title\").value,\n                this.taskForm.querySelector(\"#descr\").value,\n                notes);\n            this.taskForm.removeEventListener('submit', this.handleSubmit)\n        };\n\n        this.taskForm.addEventListener('submit', this.handleSubmit);\n    }\n\n    editTask(div){\n        this.popupForm.showModal();\n        this.taskForm.querySelector(\"#title\").value = this.taskMap.get(div).getTitle;\n        this.taskForm.querySelector(\"#descr\").value = this.taskMap.get(div).getDescr;\n\n        this.handleSubmit = (event) => {\n            event.preventDefault();\n            this.publishEdit(div, \n                this.taskForm.querySelector(\"#title\").value,\n                this.taskForm.querySelector(\"#descr\").value);\n            this.taskForm.removeEventListener('submit', this.handleSubmit)\n        };\n\n        this.taskForm.addEventListener('submit', this.handleSubmit);\n    }\n\n    changeTitle(task, title){\n        task.changeTitle(title);\n    }\n\n    changeDescription(task, description){\n        task.changeDescription(description);\n    }\n\n    publishProject(project, title, descr, notes){\n        const projElem = document.createElement(\"div\");\n        projElem.className = \"project\";\n        this.publishElems(project, projElem, title, descr, notes);\n        document.getElementById(\"content\").appendChild(projElem);\n        this.coupleItems(projElem, project);\n        this.taskForm.reset();\n        this.popupForm.close();\n        return projElem;\n    }\n\n    publishTask(task, parentDiv, title, descr, notes){\n        const taskElem = document.createElement(\"li\");\n        taskElem.className = \"subtask\";\n        this.publishElems(task, taskElem, title, descr, notes);\n        parentDiv.appendChild(taskElem);\n        this.coupleItems(taskElem, task);\n        this.taskForm.reset();\n        this.popupForm.close();\n        return taskElem;\n    }\n\n    publishEdit(div, title, descr){\n        let loadedTask = this.taskMap.get(div);\n        this.changeTitle(loadedTask, title);\n        this.changeDescription(loadedTask, descr);\n        let titleElem = div.querySelector(\"#myTitle\");\n        let descrElem = div.querySelector(\"#myDescr\");\n        titleElem.textContent = title;\n        descrElem.textContent = descr;\n        _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].publish();\n        this.taskForm.reset();\n        this.popupForm.close();\n    }\n\n    addNoteToTask(task, note){\n        task.addNote(note);\n        _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].publish();\n    }\n\n    addNoteToDiv(div, note, task, noteIndex){\n        const noteDiv = document.createElement(\"div\");\n        const noteItem = document.createElement(\"li\");\n        const deleteButton = document.createElement(\"button\");\n        const editButton = document.createElement(\"button\");\n\n        let myNoteIndex;\n        if(typeof noteIndex !== \"undefined\"){\n            console.log(\"shouldn't be here\");\n            task.replaceNote(noteIndex, note)\n            _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].publish();\n            myNoteIndex = noteIndex;\n        }\n        else{\n            console.log(\"should be here\");\n            myNoteIndex = task.getNotesLen();\n        }\n        console.log(\"NOTE IND: \" + myNoteIndex);\n        this.noteMap.set(noteDiv, myNoteIndex);\n\n        deleteButton.textContent = \"Delete\";\n        editButton.textContent = \"Edit\";\n        \n        deleteButton.addEventListener('click', (event) => {\n            this.deleteNote(noteDiv, task, myNoteIndex);\n        });\n\n        editButton.addEventListener(\"click\", (event) => {\n            this.editNotePopUp(note, noteDiv, task);\n        });\n\n        noteItem.textContent = note;\n\n        noteDiv.appendChild(noteItem);\n        noteDiv.appendChild(deleteButton);\n        noteDiv.appendChild(editButton);\n        div.appendChild(noteDiv);\n    }\n\n    deleteNote(noteDiv, task, index){\n        task.deleteNote(index);\n        this.noteMap.delete(noteDiv);\n        noteDiv.remove();\n    }\n\n    editNotePopUp(note, noteDiv, task){\n        const editNoteForm = document.createElement(\"form\");\n        editNoteForm.method = \"dialog\";\n        const input = document.createElement(\"input\");\n        input.name = \"newNote\";\n        input.id = \"newNote\";\n        input.type = \"text\";\n        input.value = note;\n        editNoteForm.appendChild(input);\n\n        const submit = document.createElement(\"input\");\n        submit.type = \"submit\";\n        submit.id = \"submit\";\n        submit.value = \"OK\"\n        editNoteForm.appendChild(submit);\n\n        let noteIndex = this.noteMap.get(noteDiv);\n        console.log(\"NOTE INDEX: \" + noteIndex);\n\n        editNoteForm.addEventListener(\"submit\", (event) => {\n            event.preventDefault();\n            this.changeNote(input.value, editNoteForm, noteIndex, task);\n        });\n\n        this.noteMap.delete(noteDiv);\n        noteDiv.replaceWith(editNoteForm);\n    }\n\n    changeNote(note, noteForm, noteIndex, task){\n        console.log(\"CHANGE NOTE: \" + noteIndex);\n        let newNoteDiv = this.notesContent();\n        this.addNoteToDiv(newNoteDiv, note, task, noteIndex);\n        noteForm.replaceWith(newNoteDiv);\n    }\n\n    notesContent(){\n        const notesDiv = document.createElement(\"div\");\n        notesDiv.id = \"notesContent\";\n        return notesDiv;\n    }\n\n    notesForm(){\n        const newNoteForm = document.createElement(\"form\");\n        newNoteForm.method = \"dialog\";\n        const label = document.createElement(\"label\");\n        label.textContent = \"New Note:\"\n        const input = document.createElement(\"input\");\n        input.name = \"note\";\n        input.id = \"note\";\n        input.type = \"text\";\n        label.appendChild(input);\n        newNoteForm.appendChild(label);\n        const submit = document.createElement(\"input\");\n        submit.type = \"submit\";\n        submit.id = \"submit\";\n        submit.value = \"Add Note\"\n        newNoteForm.appendChild(submit);\n        return newNoteForm;\n    }\n\n    createNotesPopUp(task, notes){\n        const notesPopUp = document.createElement(\"dialog\");\n        notesPopUp.id = \"notesPopUp\";\n        const notesDiv = this.notesContent();\n        const newNoteForm = this.notesForm();\n        notesPopUp.appendChild(notesDiv);\n        notesPopUp.appendChild(newNoteForm);\n\n        let handleAddNote = (event) => {\n            event.preventDefault();\n            this.addNoteToTask(task, newNoteForm.querySelector(\"#note\").value);\n            this.addNoteToDiv(notesDiv, newNoteForm.querySelector(\"#note\").value, task);\n            newNoteForm.reset();\n        };\n\n        newNoteForm.addEventListener(\"submit\", handleAddNote);\n        document.body.prepend(notesPopUp);\n        \n        const doneButton = document.createElement(\"button\");\n        doneButton.textContent = \"Done\";\n\n        let handleDone = (event) => {\n            notesPopUp.close();\n        }\n\n        doneButton.addEventListener(\"click\", handleDone);\n        notesPopUp.appendChild(doneButton);\n\n        for(let i = 0; i < notes.length; i++){\n            this.addNoteToTask(task, notes[i]);\n            this.addNoteToDiv(notesDiv, notes[i], task);\n        }\n\n        notesPopUp.close();\n        return notesPopUp;\n    }\n\n    dropDownFunctionality(parentDiv){\n        console.log(\"children length: \" + parentDiv.children.length);\n        for(let i = 0; i < parentDiv.children.length; i++){\n            let child = parentDiv.children[i];\n            console.log(child.id);\n            if(child.id === \"addTaskDiv\" || child.className === \"subtask\"){\n                let style = getComputedStyle(child);\n                if(style.display === \"none\"){\n                    child.style.display = \"flex\";\n                    child.style.flexDirection = \"column\";\n                }\n                else{\n                    child.style.display = \"none\";\n                }\n            }\n        }\n    }\n\n    publishElems(task, projElem, title, descr, notes){\n        const dropDownDiv = document.createElement(\"div\");\n        dropDownDiv.id = \"dropDownDiv\";\n\n        const dropDownButton = document.createElement(\"button\");\n        dropDownButton.id = \"dropDown\";\n\n        dropDownButton.addEventListener('click', (event) => {\n            this.dropDownFunctionality(projElem);\n        });\n\n        this.changeTitle(task, title);\n        this.changeDescription(task, descr);\n\n        const headerDiv = document.createElement(\"div\");\n        headerDiv.id = \"headerDiv\";\n\n        const titleElem = document.createElement(\"h1\");\n        titleElem.id = \"myTitle\";\n\n        const descrElem = document.createElement(\"h2\");\n        descrElem.id = \"myDescr\";\n\n        const addTaskDiv = document.createElement(\"p\");\n        addTaskDiv.id = \"addTaskDiv\";\n\n        //also add a checkbox and notes\n        const notesPopUp = this.createNotesPopUp(task, notes);\n        const notesButton = document.createElement(\"button\");\n\n        const addTask = document.createElement(\"button\");\n        //set add new task class here with a plus sign\n        const deleteTask = document.createElement(\"button\");\n        const editButton = document.createElement(\"button\");\n\n        deleteTask.id = \"deleteTask\";\n\n        addTask.textContent = \"Add new subtask +\";\n        addTask.id = \"addTask\";\n\n        editButton.id = \"editButton\";\n\n        notesButton.textContent = \"Notes\";\n        notesButton.id = \"notesButton\";\n        \n        addTask.addEventListener('click', () => {\n            this.newSubtask(projElem);\n        }); //add event listener to button that calls on newSubtask method\n\n        deleteTask.addEventListener('click', () => {\n            this.deleteTask(projElem);\n        });\n\n        editButton.addEventListener('click', () => {\n            this.editTask(projElem);\n        });\n\n        notesButton.addEventListener('click', () => {\n            notesPopUp.showModal();\n        });\n\n        titleElem.textContent = task.getTitle;\n        descrElem.textContent = task.getDescr;\n        dropDownDiv.appendChild(dropDownButton);\n        headerDiv.appendChild(dropDownDiv);\n        dropDownDiv.appendChild(titleElem);\n        headerDiv.appendChild(descrElem);\n        projElem.appendChild(headerDiv);\n        projElem.appendChild(addTaskDiv);\n        addTaskDiv.appendChild(addTask);\n        titleElem.appendChild(deleteTask);\n        titleElem.appendChild(editButton);\n        titleElem.appendChild(notesButton);\n        _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].publish();\n    }\n\n    deleteTask(div){\n        let task = this.taskMap.get(div);\n        task.deleteTask();\n        this.taskMap.delete(div);\n        div.remove();\n        _TaskObjects_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].publish();\n    }\n\n    coupleItems(div, task){\n        this.taskMap.set(div, task);\n    }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({DOM_Editor});\n\n\n\n\n\n\n//# sourceURL=webpack://to_do_list/./src/DOM_Editor.js?\n}");

/***/ }),

/***/ "./src/JSONEditor.js":
/*!***************************!*\
  !*** ./src/JSONEditor.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction write(projects){\n    const jsonString = JSON.stringify(projects, null, 2);\n    localStorage.setItem(\"projects\", jsonString);\n    console.log(jsonString);\n}\n\nfunction read(json){\n    console.log(\"reading json\");\n    const savedProjects = localStorage.getItem(\"projects\");\n    console.log(\"got projects\");\n    let projectsArray = [];\n    if(savedProjects){\n        projectsArray = JSON.parse(savedProjects);\n        console.log(\"parsed json\");\n    }\n    console.log(projectsArray.length);\n    return projectsArray;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({write, read});\n\n//# sourceURL=webpack://to_do_list/./src/JSONEditor.js?\n}");

/***/ }),

/***/ "./src/TaskObjects.js":
/*!****************************!*\
  !*** ./src/TaskObjects.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _JSONEditor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./JSONEditor */ \"./src/JSONEditor.js\");\n\n\nvar projects = [];\nlet idToTaskMap = new Map();\n\n\nclass Task {\n    constructor(){\n        this.title = \"Project \" + projects.length;\n        this.description = \"Description goes here.\";\n        this.notes = [];\n        this.isDone = false;\n        this.subtasks = [];\n        this.parentID = null;\n        this.id = crypto.randomUUID();\n    }\n\n    checkbox(){\n        if(this.isDone){\n            this.isDone = false;\n        }\n        else{\n            this.isDone = true;\n        }\n    }\n\n    setID(myID){\n        this.id = myID;\n    }\n\n    setDone(done){\n        this.isDone = done;\n    }\n\n    addNote(note){\n        this.notes.push(note);\n    }\n\n    getNotesLen(){\n        return this.notes.length - 1;\n    }\n\n    replaceNote(index, newNote){\n        this.notes[index] = newNote;\n    }\n\n    deleteNote(index){\n        this.notes.splice(index, 1);\n    }\n\n    printNotes(){\n        console.log(this.notes);\n    }\n\n    addSubTask(subtask){\n        this.subtasks.push(subtask);\n        subtask.setParent(this.id);\n    }\n\n    switchSubTasks(ind1, ind2){\n        st1 = this.subtask[ind1];\n        st2 = this.subtask[ind2];\n\n        this.subtask[ind1] = st2;\n        this.subtask[ind2] = st1;\n    }\n\n    changeTitle(myTitle){\n        this.title = myTitle;\n    }\n\n    changeDescription(myDescription){\n        this.description = myDescription;\n    }\n\n    setParent(myParentID){\n        this.parentID = myParentID;\n    }\n\n    deleteTask(){\n        if(this.parentID){\n            removeFromArray(idToTaskMap.get(this.parentID).subtasks, this);\n        }\n        else{\n            removeFromArray(projects, this);\n        }\n    }\n\n    get getTitle(){\n        return this.title;\n    }\n\n    get getDescr(){\n        return this.description;\n    }\n}\n\nfunction removeFromArray(arr, task){\n    const ind = arr.indexOf(task);\n    if(ind !== -1){\n        arr.splice(ind, 1);\n    }\n}\n\nfunction makeProject(id){\n    let project = new Task();\n    projects.push(project);\n    if(id){\n        project.setID(id);\n    }\n    idToTaskMap.set(project.id, project);\n    return project;\n}\n\nfunction makeSubtask(parentTask, id){\n    let subtask = new Task();\n    subtask.changeTitle(\"Task \" + parentTask.subtasks.length);\n    if(id){\n        subtask.setID(id);\n    }\n    parentTask.addSubTask(subtask);\n    idToTaskMap.set(subtask.id, subtask);\n    return subtask;\n}\n\n\nfunction writeJSON(){\n    _JSONEditor__WEBPACK_IMPORTED_MODULE_0__[\"default\"].write(projects);\n}\n\nfunction publish(){\n    writeJSON();\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({Task, makeProject, makeSubtask, publish});\n\n\n\n\n//# sourceURL=webpack://to_do_list/./src/TaskObjects.js?\n}");

/***/ }),

/***/ "./src/images/dropDown.png":
/*!*********************************!*\
  !*** ./src/images/dropDown.png ***!
  \*********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"b1836104a6de852c3a2c.png\";\n\n//# sourceURL=webpack://to_do_list/./src/images/dropDown.png?\n}");

/***/ }),

/***/ "./src/images/edit.svg":
/*!*****************************!*\
  !*** ./src/images/edit.svg ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"6c91637dfd6a03a407a1.svg\";\n\n//# sourceURL=webpack://to_do_list/./src/images/edit.svg?\n}");

/***/ }),

/***/ "./src/images/trash.png":
/*!******************************!*\
  !*** ./src/images/trash.png ***!
  \******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"539f5b124a1ccd24d88d.png\";\n\n//# sourceURL=webpack://to_do_list/./src/images/trash.png?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _DOM_Editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DOM_Editor */ \"./src/DOM_Editor.js\");\n\n\nnew _DOM_Editor__WEBPACK_IMPORTED_MODULE_0__[\"default\"].DOM_Editor();\n\n//# sourceURL=webpack://to_do_list/./src/index.js?\n}");

/***/ }),

/***/ "./src/styles.css":
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://to_do_list/./src/styles.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = document.baseURI || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;