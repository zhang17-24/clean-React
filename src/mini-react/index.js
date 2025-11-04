/**
 * mini-react/index.js
 * 
 * 导出Mini-React框架的所有核心功能
 */

// 导入所有模块
const createElement = require('./createElement');
const { render } = require('./render');
const Component = require('./component');
const { useState } = require('./hooks');

// 导出所有功能
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createElement,
    render,
    Component,
    useState
  };
}

// 如果在浏览器环境中，也添加到全局对象
if (typeof window !== 'undefined') {
  window.MiniReact = {
    createElement,
    render,
    Component,
    useState
  };
}

