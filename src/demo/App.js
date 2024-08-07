import $ from "jquery";
import ShoppingCart from "./ShoppingCart/ShoppingCart.js";
import List from "./List/List.js";

export default class App {
  constructor(id) {
    // 工厂模式
    this.$el = $(`#${id}`);
  }

  // 初始化购物车
  initShoppingCart() {
    this.shoppingCart = new ShoppingCart(this);
    this.shoppingCart.init();
  }

  // 初始化列表
  initList() {
    this.list = new List(this);
    this.list.init();
  }

  init() {
    // 模板方法模式：渲染有统一的方法，内部包含了各模块的渲染
    this.initShoppingCart();
    this.initList();
  }
}
