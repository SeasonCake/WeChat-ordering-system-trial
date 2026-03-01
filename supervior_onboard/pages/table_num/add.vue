<template>
  <view class="uni-container">
    <uni-forms ref="form" :model="formData" validateTrigger="bind">
      <uni-forms-item name="table_number" label="桌号" required>
        <uni-easyinput placeholder="请输入餐桌编号" type="number" v-model="formData.table_number"></uni-easyinput>
      </uni-forms-item>
    </uni-forms>

    <view class="uni-button-group">
      <button type="primary" class="uni-button" :loading="generating" :disabled="generating"
        @click="generateAndSubmit">
        {{ generating ? '生成中...' : '一键生成小程序码' }}
      </button>
      <navigator open-type="navigateBack" style="margin-left: 15px;">
        <button class="uni-button" style="width: 100px;">返回</button>
      </navigator>
    </view>

    <view v-if="qrcodePreview" class="qrcode-preview">
      <view class="qrcode-preview__title">生成结果预览</view>
      <image :src="qrcodePreview" mode="aspectFit" class="qrcode-preview__img"></image>
      <view class="qrcode-preview__info">桌号：{{ generatedTable }}</view>
    </view>
  </view>
</template>

<script>
  const tableCountsObj = uniCloud.importObject('table_counts')

  export default {
    data() {
      return {
        formData: {
          table_number: null
        },
        generating: false,
        qrcodePreview: '',
        generatedTable: '',
        rules: {
          table_number: {
            rules: [
              { required: true, errorMessage: '请输入桌号' },
              { format: 'number', errorMessage: '桌号必须为数字' }
            ]
          }
        }
      }
    },
    onReady() {
      this.$refs.form.setRules(this.rules)
    },
    methods: {
      async generateAndSubmit() {
        try {
          await this.$refs.form.validate()
        } catch (e) {
          return
        }

        const tableNumber = parseInt(this.formData.table_number)
        if (!tableNumber || tableNumber < 1) {
          uni.showToast({ title: '请输入有效的桌号', icon: 'none' })
          return
        }

        this.generating = true
        uni.showLoading({ title: '正在生成小程序码...', mask: true })

        try {
          const res = await tableCountsObj.generateQRCode(tableNumber)

          if (res.errCode !== 0) {
            uni.showModal({
              title: '生成失败',
              content: res.errMsg || '未知错误',
              showCancel: false
            })
            return
          }

          this.generatedTable = tableNumber
          const fileID = res.data.qrcode_url
          const tempRes = await uniCloud.getTempFileURL({ fileList: [fileID] })
          if (tempRes.fileList && tempRes.fileList.length > 0) {
            this.qrcodePreview = tempRes.fileList[0].tempFileURL
          }

          uni.showToast({ title: '生成成功' })
          this.getOpenerEventChannel().emit('refreshData')
        } catch (err) {
          uni.showModal({
            title: '生成失败',
            content: err.message || '请求服务失败',
            showCancel: false
          })
        } finally {
          this.generating = false
          uni.hideLoading()
        }
      }
    }
  }
</script>

<style scoped>
  .qrcode-preview {
    margin-top: 30px;
    text-align: center;
    padding: 20px;
    background: #f8f8f8;
    border-radius: 8px;
  }
  .qrcode-preview__title {
    font-weight: bold;
    font-size: 16px;
    margin-bottom: 15px;
    color: #333;
  }
  .qrcode-preview__img {
    width: 250px;
    height: 250px;
    margin: 0 auto;
    border: 1px solid #eee;
    border-radius: 8px;
    background: #fff;
  }
  .qrcode-preview__info {
    margin-top: 10px;
    font-size: 14px;
    color: #666;
  }
</style>
