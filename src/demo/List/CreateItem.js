import Item from "./Item";

// 优惠商品的处理逻辑
function createDiscount(itemData) {
  // 用代理做折扣显示
  // 代理模式
  return new Proxy(itemData, {
    get(target, key) {
      if (key === "name") {
        return `${target[key]}【折扣】`;
      }
      if (key === "price") {
        return target[key] * 0.899;
      }
      return target[key];
    },
  });
}

// 工厂模式
export default function (list, itemData) {
  if (itemData.discount) {
    itemData = createDiscount(itemData);
  }
  return new Item(list, itemData);
}
