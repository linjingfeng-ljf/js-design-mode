// 单例模式
class Cart {
  constructor() {
    this.list = [];
  }

  // 添加商品到购物车
  add(data) {
    this.list.push(data);
  }

  // 从购物车中移除商品
  del(id) {
    this.list = this.list.filter((item) => item.id !== id);
  }

  // 获取购物车中的商品列表
  getList() {
    return this.list.map((item) => item.name).join("\n");
  }
}

// 返回单例
let getCart = (function () {
  let cart;
  return function () {
    if (!cart) {
      cart = new Cart();
    }
    return cart;
  };
})();

export default getCart;
