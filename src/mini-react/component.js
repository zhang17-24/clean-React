/**
 * Component - React类组件的基类
 * 
 * 所有类组件都应该继承自这个基类。
 * 提供了状态管理和生命周期方法。
 */
class Component {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    this._dom = null; // 组件对应的DOM节点
  }
  
  /**
   * setState - 更新组件状态并重新渲染
   * 
   * 这是React中更新状态的唯一方式。
   * 当调用setState时，组件会重新渲染。
   * 
   * @param {object|function} updater - 状态更新器
   *   - object: 直接合并到state中
   *   - function: 接收prevState和props，返回新的state对象
   * 
   * @example
   * // 方式1：直接传入对象
   * this.setState({ count: this.state.count + 1 });
   * 
   * @example
   * // 方式2：使用函数（推荐，可以访问最新的state）
   * this.setState(prevState => ({
   *   count: prevState.count + 1
   * }));
   */
  setState(updater) {
    let newState;
    
    // 处理不同的updater类型
    if (typeof updater === 'function') {
      // 函数形式：updater(prevState, props) => newState
      newState = updater(this.state, this.props);
    } else {
      // 对象形式：直接合并
      newState = updater;
    }
    
    // 合并新状态到当前状态
    this.state = {
      ...this.state,
      ...newState
    };
    
    // 重新渲染组件
    this._updateComponent();
  }
  
  /**
   * _updateComponent - 更新组件（内部方法）
   * 
   * 重新渲染组件，更新DOM。
   * 这是一个简化版本，实际React有更复杂的diff算法。
   */
  _updateComponent() {
    // 获取当前DOM的父节点
    const parent = this._dom.parentNode;
    
    if (!parent) {
      // 如果组件已经被卸载，不进行更新
      return;
    }
    
    // 获取新的虚拟DOM
    const newVnode = this.render();
    
    // 创建新的DOM
    const { createDOM } = require('./render');
    const newDOM = createDOM(newVnode);
    
    // 替换旧的DOM
    parent.replaceChild(newDOM, this._dom);
    
    // 更新DOM引用
    this._dom = newDOM;
    
    // 如果新的DOM也是类组件，保存组件实例
    if (newVnode._component) {
      newVnode._component._dom = newDOM;
    }
  }
  
  /**
   * componentDidMount - 组件挂载后调用
   * 
   * 这是一个生命周期方法，组件首次渲染到DOM后调用。
   * 可以在这里进行：
   * - DOM操作
   * - 网络请求
   * - 设置定时器
   * - 订阅事件
   * 
   * 子类可以重写此方法。
   */
  componentDidMount() {
    // 默认实现为空，子类可以重写
  }
  
  /**
   * componentWillUnmount - 组件卸载前调用
   * 
   * 这是一个生命周期方法，组件从DOM中移除前调用。
   * 可以在这里进行清理工作：
   * - 清除定时器
   * - 取消网络请求
   * - 取消事件订阅
   * 
   * 子类可以重写此方法。
   */
  componentWillUnmount() {
    // 默认实现为空，子类可以重写
  }
  
  /**
   * render - 渲染组件（必须由子类实现）
   * 
   * 返回组件的虚拟DOM。
   * 子类必须实现此方法。
   * 
   * @returns {object} 虚拟DOM节点
   * 
   * @throws {Error} 如果子类没有实现render方法
   */
  render() {
    throw new Error('子类必须实现render方法');
  }
}

// 标记这是React组件类（用于render.js中识别类组件）
Component.prototype.isReactComponent = true;

// 导出类
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Component;
}

