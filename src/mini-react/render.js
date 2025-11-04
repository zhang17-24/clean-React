/**
 * render - 将虚拟DOM渲染到真实DOM
 * 
 * 这是React的核心渲染函数，负责将虚拟DOM转换为真实DOM并插入到容器中。
 * 
 * @param {object} vnode - 虚拟DOM节点
 * @param {HTMLElement} container - 目标DOM容器
 * 
 * @example
 * const vnode = createElement('div', { id: 'app' }, 'Hello');
 * render(vnode, document.getElementById('root'));
 */

// 当前正在渲染的组件实例（用于函数组件和hooks）
let currentComponent = null;
let currentHookIndex = 0;

// 存储所有组件实例的映射（用于更新）
const componentInstances = new Map();

function render(vnode, container) {
  // 清空容器
  container.innerHTML = '';
  
  // 重置组件状态
  currentComponent = null;
  currentHookIndex = 0;
  
  // 开始渲染
  const dom = createDOM(vnode);
  if (dom) {
    container.appendChild(dom);
  }
}

/**
 * createDOM - 根据虚拟DOM创建真实DOM节点
 * 
 * @param {object} vnode - 虚拟DOM节点
 * @returns {HTMLElement|Text} 真实DOM节点
 */
function createDOM(vnode) {
  // 处理空值
  if (!vnode || vnode === null || vnode === undefined || vnode === false || vnode === true) {
    return null;
  }
  
  // 处理文本节点
  if (vnode.type === 'TEXT_ELEMENT') {
    return document.createTextNode(vnode.props.nodeValue);
  }
  
  // 处理函数组件
  if (typeof vnode.type === 'function') {
    return createFunctionComponentDOM(vnode);
  }
  
  // 处理类组件
  if (vnode.type.prototype && vnode.type.prototype.isReactComponent) {
    return createClassComponentDOM(vnode);
  }
  
  // 处理普通HTML元素
  // 创建DOM元素
  const dom = document.createElement(vnode.type);
  
  // 设置属性
  updateProps(dom, {}, vnode.props);
  
  // 递归渲染子节点
  if (vnode.props.children) {
    vnode.props.children.forEach(child => {
      const childDOM = createDOM(child);
      if (childDOM) {
        dom.appendChild(childDOM);
      }
    });
  }
  
  return dom;
}

/**
 * createFunctionComponentDOM - 创建函数组件的DOM
 * 
 * @param {object} vnode - 函数组件的虚拟DOM
 * @returns {HTMLElement|Text} 真实DOM节点
 */
function createFunctionComponentDOM(vnode) {
  const { type: Component, props } = vnode;
  
  // 保存之前的组件实例和hook索引
  const prevComponent = currentComponent;
  const prevHookIndex = currentHookIndex;
  
  // 检查是否已有组件实例（用于更新）
  let componentInstance = vnode._componentInstance;
  
  if (!componentInstance) {
    // 首次渲染，创建新的组件实例
    componentInstance = {
      type: 'function',
      Component,
      props,
      hooks: [],
      hooksIndex: 0,
      _dom: null,
      _container: null
    };
    vnode._componentInstance = componentInstance;
  } else {
    // 更新渲染，更新props
    componentInstance.props = props;
  }
  
  // 设置当前组件实例（用于hooks）
  currentComponent = componentInstance;
  currentHookIndex = 0;
  
  // 执行函数组件，获取返回的虚拟DOM
  const childVnode = Component(props);
  
  // 递归创建子节点的DOM
  const dom = createDOM(childVnode);
  
  // 保存DOM引用
  componentInstance._dom = dom;
  
  // 恢复之前的组件实例和hook索引
  currentComponent = prevComponent;
  currentHookIndex = prevHookIndex;
  
  return dom;
}

/**
 * updateFunctionComponent - 更新函数组件（供hooks调用）
 * 
 * @param {object} componentInstance - 组件实例
 */
function updateFunctionComponent(componentInstance) {
  const { Component, props } = componentInstance;
  
  // 保存之前的组件实例和hook索引
  const prevComponent = currentComponent;
  const prevHookIndex = currentHookIndex;
  
  // 设置当前组件实例
  currentComponent = componentInstance;
  currentHookIndex = 0;
  
  // 执行函数组件，获取新的虚拟DOM
  const newVnode = Component(props);
  
  // 获取当前DOM的父节点
  const parent = componentInstance._dom.parentNode;
  
  if (!parent) {
    // 如果组件已经被卸载，不进行更新
    currentComponent = prevComponent;
    currentHookIndex = prevHookIndex;
    return;
  }
  
  // 创建新的DOM
  const newDOM = createDOM(newVnode);
  
  // 替换旧的DOM
  parent.replaceChild(newDOM, componentInstance._dom);
  
  // 更新DOM引用
  componentInstance._dom = newDOM;
  
  // 恢复之前的组件实例和hook索引
  currentComponent = prevComponent;
  currentHookIndex = prevHookIndex;
}

/**
 * createClassComponentDOM - 创建类组件的DOM
 * 
 * @param {object} vnode - 类组件的虚拟DOM
 * @returns {HTMLElement|Text} 真实DOM节点
 */
function createClassComponentDOM(vnode) {
  const { type: Component, props } = vnode;
  
  // 创建组件实例
  const componentInstance = new Component(props);
  componentInstance.props = props;
  componentInstance.state = componentInstance.state || {};
  
  // 保存组件实例到vnode（用于后续更新）
  vnode._component = componentInstance;
  
  // 调用render方法获取虚拟DOM
  const childVnode = componentInstance.render();
  
  // 创建DOM
  const dom = createDOM(childVnode);
  
  // 保存DOM引用到组件实例（用于后续更新）
  componentInstance._dom = dom;
  
  // 调用componentDidMount生命周期
  if (componentInstance.componentDidMount) {
    // 使用setTimeout确保DOM已经插入到页面中
    setTimeout(() => {
      componentInstance.componentDidMount();
    }, 0);
  }
  
  return dom;
}

/**
 * updateProps - 更新DOM元素的属性
 * 
 * @param {HTMLElement} dom - DOM元素
 * @param {object} oldProps - 旧属性
 * @param {object} newProps - 新属性
 */
function updateProps(dom, oldProps, newProps) {
  // 处理事件监听器（以on开头的属性）
  Object.keys(newProps).forEach(key => {
    if (key === 'children') {
      // children单独处理，不在这里设置
      return;
    }
    
    if (key.startsWith('on')) {
      // 事件处理
      const eventName = key.toLowerCase().substring(2); // onClick -> click
      // 移除旧的事件监听器（如果有）
      if (oldProps && oldProps[key]) {
        dom.removeEventListener(eventName, oldProps[key]);
      }
      // 添加新的事件监听器
      dom.addEventListener(eventName, newProps[key]);
    } else if (key === 'className') {
      // className特殊处理（React使用className而不是class）
      dom.className = newProps[key] || '';
    } else if (key === 'style' && typeof newProps[key] === 'object') {
      // style对象处理
      Object.assign(dom.style, newProps[key]);
    } else if (key === 'value') {
      // value特殊处理（用于input等表单元素）
      dom.value = newProps[key] || '';
    } else if (key === 'disabled') {
      // disabled特殊处理（布尔属性）
      if (newProps[key]) {
        dom.setAttribute('disabled', '');
        dom.disabled = true;
      } else {
        dom.removeAttribute('disabled');
        dom.disabled = false;
      }
    } else {
      // 普通属性
      dom.setAttribute(key, newProps[key]);
    }
  });
}

// 导出函数和内部函数（用于组件更新）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    render, 
    createDOM, 
    currentComponent,
    getCurrentHookIndex: () => currentHookIndex,
    setCurrentHookIndex: (index) => { currentHookIndex = index; },
    updateFunctionComponent
  };
}

