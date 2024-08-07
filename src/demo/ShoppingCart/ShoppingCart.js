import $ from "jquery";
import getCart from "./GetCart";

export default class ShoppingCart {
  constructor(app) {
    this.app = app;
    // 工厂模式
    this.$el = $("<div>").css({
      paddingBottom: "10px",
      borderBottom: "1px solid #ccc",
    });
    // 单例模式
    this.cart = getCart();
  }

  initBtn() {
    let $btn = $("<button>购物车</button>");
    // 网页点击事件 观察者模式
    $btn.on("click", () => {
      this.showCart();
    });
    this.$el.append($btn);
  }

  showCart() {
    alert(this.cart.getList());
  }

  render() {
    this.app.$el.append(this.$el);
  }

  init() {
    // 模板方法模式：渲染有统一的方法，内部包含了各模块的渲染
    this.initBtn();
    this.render();
  }
}
