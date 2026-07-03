<template>
  <main class="page">
    <div class="page-header">
      <h1>📋 用户协议</h1>
      <p>使用校园轻集市前，请仔细阅读以下协议条款</p>
    </div>

    <div class="content-card">
      <section class="section">
        <h2>一、总则</h2>
        <p>
          欢迎使用校园轻集市（以下简称"本平台"）。本协议是您与本平台之间关于使用本平台服务所订立的协议。
          您在注册、登录或使用本平台服务之前，请务必审慎阅读、充分理解本协议各条款内容。
          <strong>当您点击"注册"按钮或实际使用本平台服务时，即表示您已阅读、理解并同意接受本协议的全部内容。</strong>
        </p>
      </section>

      <section class="section">
        <h2>二、用户注册与账号管理</h2>
        <ol class="rule-list">
          <li>用户注册时应提供真实、准确的个人信息，包括但不限于姓名、学号、手机号码等。</li>
          <li>用户应对其账号下发生的所有活动承担责任，请妥善保管账号和密码信息。</li>
          <li>用户不得将账号出借、转让给他人使用，由此产生的法律后果由用户自行承担。</li>
          <li>如发现账号被他人非法使用，用户应立即通知本平台。</li>
          <li>本平台有权对长期未使用的账号进行休眠处理。</li>
        </ol>
      </section>

      <section class="section">
        <h2>三、信息发布规范</h2>
        <p>用户在本平台发布信息时，应遵守以下规范：</p>
        <ol class="rule-list">
          <li>不得发布违法、违规或违反社会公序良俗的信息。</li>
          <li>不得发布虚假、欺诈性或误导性的信息。</li>
          <li>不得发布涉及色情、暴力、赌博、毒品等违法内容。</li>
          <li>不得发布侵犯他人知识产权、隐私权等合法权益的信息。</li>
          <li>不得发布商业广告或恶意刷屏信息。</li>
          <li>发布的商品信息应真实、准确，不得夸大或虚假宣传。</li>
          <li>发布失物招领信息应如实描述物品特征和捡到/丢失地点。</li>
        </ol>
      </section>

      <section class="section">
        <h2>四、交易安全</h2>
        <ol class="rule-list">
          <li>本平台仅为信息发布与展示平台，不直接参与买卖双方的交易过程。</li>
          <li>建议用户选择<strong>当面交易</strong>，并在人流量较多的公共场所（如图书馆、食堂）进行。</li>
          <li>对于大额交易，建议通过正规第三方支付平台进行，并保留交易凭证。</li>
          <li>交易前请仔细核实对方身份信息，谨防诈骗。</li>
          <li>如遇交易纠纷，本平台将尽力协助调解，但不承担交易风险责任。</li>
        </ol>
      </section>

      <section class="section">
        <h2>五、隐私保护</h2>
        <ol class="rule-list">
          <li>本平台高度重视用户隐私保护，不会向第三方出售或出租用户个人信息。</li>
          <li>用户在本平台发布的信息将被公开显示，请自行判断是否披露个人敏感信息。</li>
          <li>本平台采取合理的技术手段保障用户信息安全，但不保证绝对的安全性。</li>
          <li>根据法律法规要求，本平台可能向有关部门提供用户信息。</li>
        </ol>
      </section>

      <section class="section">
        <h2>六、免责声明</h2>
        <ol class="rule-list">
          <li>因不可抗力或系统维护等原因导致的服务中断，本平台不承担责任。</li>
          <li>用户之间因交易产生的纠纷，由双方自行协商解决。</li>
          <li>用户发布的信息内容由其自行负责，本平台不对信息的真实性、准确性做任何保证。</li>
          <li>本平台有权对违规内容和账号进行处理，包括但不限于删除内容、冻结账号等。</li>
        </ol>
      </section>

      <section class="section">
        <h2>七、协议修改</h2>
        <p>
          本平台有权根据需要不时修改本协议条款。修改后的协议将在平台公布，
          并替代原协议。用户继续使用本平台服务即视为接受修改后的协议。
          如不同意修改内容，用户应停止使用本平台服务。
        </p>
      </section>

      <section class="section" style="text-align: center; color: #9ca3af; font-size: 14px; margin-top: 40px;">
        <p>最后更新日期：2026年7月1日</p>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page { padding: 0; }
.page-header {
  text-align: center;
  padding: 32px 0 8px;
}
.page-header h1 {
  font-size: 28px;
  margin-bottom: 8px;
}
.page-header p {
  color: #6b7280;
  font-size: 15px;
}

.content-card {
  max-width: 800px;
  margin: 24px auto 40px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 40px 48px;
}

.section {
  margin-bottom: 32px;
}
.section:last-child {
  margin-bottom: 0;
}
.section h2 {
  font-size: 19px;
  margin-bottom: 14px;
  color: #1f2937;
}
.section p {
  font-size: 15px;
  line-height: 1.8;
  color: #4b5563;
}
.section strong {
  color: #1f2937;
}

.rule-list {
  padding-left: 20px;
}
.rule-list li {
  font-size: 15px;
  line-height: 1.9;
  color: #4b5563;
  padding: 4px 0;
}
.rule-list li::marker {
  color: #4285F4;
  font-weight: 600;
}

@media (max-width: 768px) {
  .content-card {
    padding: 24px 20px;
    margin: 16px;
  }
}
</style>
