# Go 实战实验室（Labs）

本目录存放每周对应的可运行 Go 实战项目，与 `docs/` 中的原理笔记一一对应。

## 目录规划

- `w1-tx-inspector/`（即将开工）：使用 `go-ethereum/ethclient` 连接以太坊节点，实现：
  1. 拉取最新区块并输出核心状态指标
  2. 解码 ERC-20 `transfer` 交易的 `Calldata`（调用数据）
  3. 校验 `Receipt`（回执）状态、计算 EIP-1559 实际手续费并解析 `Transfer` Event Log（事件日志）
  4. 在 Sepolia 测试网本地签名发送交易，实操同 `Nonce` 加速/取消覆盖实验
