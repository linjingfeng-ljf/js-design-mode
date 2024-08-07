// ES6 装饰器的写法：在不改变原有代码的基础上，增加新的功能
// 装饰器模式
export function log(type) {
  return function (target, name, descriptor) {
    let oldValue = descriptor.value;

    descriptor.value = function () {
      // 打印日志
      console.log(`日志上报 ${type}`);

      // 执行原有的方法
      return oldValue.apply(this, arguments);
    };

    return descriptor;
  };
}
