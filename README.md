# LELEAP 官网原型

双击仓库根目录的 `index.html`，无需安装依赖或启动服务器。复制网站时请保留同级的 `src/`。本地地址示例为 `index.html#/services/sourcing`。首次打开默认英文，语言偏好可保存在当前浏览器。

## 内容维护

- 在 `src/content.js` 中编辑 `company`、导航及各栏目数据。每组 `t(...)` 依次为英文、香港繁体和简体。页面通过 `window.LELEAP_CONTENT` 读取数据。
- 图片放入 `src/assets/` 后，将对应 `image.src` 填为相对根目录的路径，例如 `src/assets/home.webp`，并更新三语 `alt`。支持 `16:9`、`4:3`、`1:1`，空路径或加载失败显示文字占位。
- 在 `company.contacts` 中填写 `value`。邮箱、电话和 WhatsApp 根据 `type` 自动生成链接，电话号码请含国际区号。地址使用纯文字或三语文案。
- `company.logo` 指向两份独立的透明 SVG。英文及香港繁体使用 `leleap-hk.svg`，简体使用 `leleap-cn.svg`。`favicon.svg` 仅含图标，原图 `leleap.jpg` 留作参考，网页不再加载它。
- 在 `src/content.js` 的 `features` 中，`productCategories: false` 关闭品类展示，旧品类链接转到 `#/services`。改为 `true` 并刷新即可恢复品类导航、商品页面和询盘联动。开关只控制展示，源代码仍包含品类数据。
- `src/app.js` 管理页面、跳转和表单，`src/style.css` 管理布局。品类关闭时，选填的产品或业务领域随咨询类型分别保留。开启后，草稿按咨询类型和品类区分。基础联系信息共用，草稿仅存于当前文档，刷新即清空。原型不会发送询盘。

## 上线前

- [ ] 核实英文注册名与所有联系方式。确认临时商标的繁简体 SVG 和 favicon，换入正式图片并复核三语文案。
- [ ] 保持离线入口。正式站计划从同一份数据预生成 `/en/`、`/zh-hk/`、`/zh-cn/` 各栏目静态 HTML，配置独立地址、标题、描述、语言互链和分享图片。目前只有首页基础元数据。
- [ ] 按真实数据用途审定隐私声明及收集提示。接入询盘服务时替换 `submitEnquiry(data)`，配置服务端校验与错误处理，按实际请求目标调整 `index.html` 和托管端的 CSP。
