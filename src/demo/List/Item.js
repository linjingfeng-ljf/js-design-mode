import $ from "jquery";
import getCard from "../ShoppingCart/GetCart";
import StateMachine from "javascript-state-machine";
import { log } from "../util/log";

export default class Item {
  constructor(list, data) {
    this.list = list;
    this.data = data;
    // 工厂模式
    this.$el = $("<div>").css({
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
    });
    // 单例模式
    this.cart = getCard();
  }

  // 初始化内容
  initContent() {
    let $el = this.$el;
    let data = this.data;
    $el.append(`<p>名称：${data.name}</p>`);
    $el.append(`<p>价格：${data.price}</p>`);
  }

  // 初始化按钮
  initBtn() {
    let $el = this.$el;
    let $btn = $(`<button>`);

    let _this = this;
    // 状态模式
    let fsm = new StateMachine({
      init: "加入购物车",
      transitions: [
        { name: "addToCart", from: "加入购物车", to: "从购物车删除" },
        { name: "deleteFromCart", from: "从购物车删除", to: "加入购物车" },
      ],
      methods: {
        // 加入购物车
        onAddToCart: function () {
          _this.addToCartHandle();
          updateText();
        },

        // 从购物车删除
        onDeleteFromCart: function () {
          _this.deleteFromCartHandle();
          updateText();
        },
      },
    });

    function updateText() {
      $btn.text(fsm.state);
    }

    // 网页点击事件 观察者模式
    $btn.on("click", () => {
      if (fsm.state === "加入购物车") {
        fsm.addToCart();
      } else {
        fsm.deleteFromCart();
      }
    });

    updateText();
    $el.append($btn);
  }

  // 添加到购物车
  // 装饰器模式
  @log("add")
  addToCartHandle() {
    this.cart.add(this.data);
  }

  // 从购物车删除
  // 装饰器模式
  @log("del")
  deleteFromCartHandle() {
    this.cart.del(this.data.id);
  }

  render() {
    this.list.$el.append(this.$el);
  }

  init() {
    // 模板方法模式：渲染有统一的方法，内部包含了各模块的渲染
    this.initContent();
    this.initBtn();
    this.render();
  }
}
