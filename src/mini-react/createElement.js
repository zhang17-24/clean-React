/**
 * createElement - 创建虚拟DOM节点
 * 
 * 这是React的核心函数之一，用于创建虚拟DOM对象。
 * 虚拟DOM是真实DOM的轻量级JavaScript表示，便于进行高效的DOM操作。
 * 
 * @param {string|function|class} type - 元素类型
 *   - string: HTML标签名（如 'div', 'span'）
 *   - function: 函数组件
 *   - class: 类组件
 * @param {object|null} props - 元素的属性对象
 *   - 包含所有HTML属性（如 id, className, onClick等）
 *   - 如果是组件，props会传递给组件
 * @param {...any} children - 子节点
 *   - 可以是文本、数字、虚拟DOM节点或数组
 *   - 可以有多个子节点
 * 
 * @returns {object} 虚拟DOM对象，包含：
 *   - type: 节点类型
 *   - props: 属性对象（children会被包含在props中）
 *   - children: 子节点数组（扁平化处理）
 * 
 * @example
 * // 创建简单的div元素
 * createElement('div', { id: 'app' }, 'Hello World')
 * 
 * @example
 * // 创建嵌套元素
 * createElement('div', null,
 *   createElement('h1', null, '标题'),
 *   createElement('p', null, '内容')
 * )
 */
function createElement(type, props, ...children) {
  // 处理props，如果props为null或undefined，使用空对象
  props = props || {};
  
  // 处理children数组
  // 1. 将所有子节点收集到一个数组中
  // 2. 扁平化处理，如果子节点是数组，展开它
  // 3. 过滤掉null、undefined和false（React的假值处理）
  // 4. 将文本节点转换为字符串
  const processedChildren = children
    .flat(Infinity) // 扁平化所有嵌套数组
    .filter(child => child != null && child !== false && child !== true) // 过滤假值
    .map(child => {
      // 如果子节点是对象（已经是虚拟DOM），直接返回
      if (typeof child === 'object') {
        return child;
      }
      // 如果是文本、数字等原始类型，转换为文本节点
      return {
        type: 'TEXT_ELEMENT',
        props: {
          nodeValue: String(child),
          children: []
        }
      };
    });
  
  // 将children添加到props中（React的约定）
  props.children = processedChildren;
  
  // 返回虚拟DOM对象
  return {
    type,
    props
  };
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
  module.exports = createElement;
}

