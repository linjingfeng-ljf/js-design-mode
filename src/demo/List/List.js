import $ from "jquery";
import { GET_LIST } from "../config/config.js";
import createItem from "./CreateItem.js";

export default class List {
  constructor(app) {
    this.app = app;
    // 工厂模式
    this.$el = $("<div>");
  }

  // 获取数据
  loadData() {
    // 返回 Promise 实例
    // 观察者模式
    return fetch(GET_LIST).then((res) => res.json());
  }

  // 生成列表
  initItemList(data) {
    data.forEach((itemData) => {
      // 创建一个 Item 实例 然后init()
      // 工厂模式
      let item = createItem(this, itemData);
      item.init();
    });
  }

  // 渲染
  render() {
    this.app.$el.append(this.$el);
  }

  init() {
    // 模板方法模式：渲染有统一的方法，内部包含了各模块的渲染
    // Promise 观察者模式
    this.loadData()
      .then((data) => {
        this.initItemList(data);
      })
      .then(() => {
        // 渲染
        this.render();
      });
  }
}
