<template>
	<view>
		<!-- header start -->
		<view>
			<u-swiper :list="bannerList" mode="rect" height="700" border-radius="0"></u-swiper>
		</view>
		<!-- header end -->

		<!-- body start -->
		<view class="body">
			<u-grid :col="2" :border="false">
				<u-grid-item @click="orderFood(0)">
					<u-image src="/static/index/service.jpg" width="150" height="150"></u-image>
					<view class="body__text">门店堂食</view>
				</u-grid-item>
				<u-grid-item @click="orderFood(1)">
					<u-image src="/static/index/takeaway.jpg" width="150" height="150"></u-image>
					<view class="body__text">外卖派送</view>
				</u-grid-item>
			</u-grid>
		</view>
		<!-- body end -->

		<!-- slot start -->
		<u-gap height="20" bg-color="#fafafa"></u-gap>
		<!-- slot end -->

		<!-- integral start -->
		<view class="integral">
			<view>
				<u-image src="/static/index/integral.jpg" width="200" height="200"></u-image>
			</view>
			<view>
				<view class="integral__nav">我的积分：<text>777</text></view>
				<view class="integral__desc">可兑换现金优惠券和周边礼品 ></view>
			</view>
		</view>
		<!-- integral end -->
		
		<!-- slot start -->
		<u-gap height="20" bg-color="#fafafa"></u-gap>
		<!-- slot end -->

		<!-- head start -->
		<view>
			<u-grid :col="3" :border="false">
				<u-grid-item>
					<view class="grid-text">积分商城</view>
					<view class="grid-desc">好多神秘好礼等你</view>
					<u-image src="/static/index/integralShop.png" width="120" height="120"></u-image>
				</u-grid-item>
				<u-grid-item>
					<view class="grid-text">会员中心</view>
					<view class="grid-desc">享受会员的特异功能</view>
					<u-image src="/static/index/vipCenter.png" width="120" height="120"></u-image>
				</u-grid-item>
				<u-grid-item>
					<view class="grid-text">活动中心</view>
					<view class="grid-desc">更多活动等你参加</view>
					<u-image src="/static/index/activityCenter.png" width="120" height="120"></u-image>
				</u-grid-item>
			</u-grid>
		</view>
		<!-- head end -->

		<!-- 扫码入座弹窗 -->
		<u-popup v-model="tablePopupShow" mode="bottom" border-radius="14" :closeable="false"
			:mask-close-able="false">
			<view class="table-popup">
				<view class="table-popup__header">
					<view class="table-popup__badge">堂食</view>
					<view class="table-popup__num">{{currentTable}} 号桌</view>
					<view class="table-popup__tip">欢迎光临，请选择用餐人数</view>
				</view>
				<u-grid :col="4" :border="false" hover-class="none">
					<u-grid-item v-for="item in 12" :key="item" :custom-style="peopleGridStyle"
						@click="confirmTable(item)">
						<view class="table-popup__people-num">
							<!-- #ifdef MP-WEIXIN -->
							{{item+1}}人
							<!-- #endif -->
							<!-- #ifdef H5 -->
							{{item}}人
							<!-- #endif -->
						</view>
					</u-grid-item>
				</u-grid>
				<u-gap height="40"></u-gap>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bannerList: [
					'/static/index/banner.jpg'
				],
				// 扫码桌号相关
				tablePopupShow: false,
				currentTable: 0,
				peopleGridStyle: {
					border: '20rpx solid #fff',
					borderRadius: '50rpx',
					padding: '40rpx 0',
					backgroundColor: '#f4f4f5'
				}
			}
		},
		onLoad(options) {
			// 用户扫描桌号小程序码进入时，scene 携带桌号信息（URL编码）
			if (options && options.scene) {
				const scene = decodeURIComponent(options.scene)
				const params = {}
				scene.split('&').forEach(item => {
					const kv = item.split('=')
					if (kv.length === 2) {
						params[kv[0]] = kv[1]
					}
				})
			if (params.table) {
				const table = parseInt(params.table, 10)
				if (!isNaN(table) && table > 0) {
					this.currentTable = table
					this.tablePopupShow = true
				}
			}
			}
		},
		methods: {
			orderFood(param) {
				uni.setStorageSync('subCurrent', param);
				uni.switchTab({
					url: '/pages/menu/menu'
				})
			},
			confirmTable(param) {
				let people
				// #ifdef H5
				people = param
				// #endif
				// #ifdef MP-WEIXIN
				people = param + 1
				// #endif

				uni.setStorageSync('tableNumber', this.currentTable)
				uni.setStorageSync('dinnerCount', people)
				uni.setStorageSync('subCurrent', 0)
				this.tablePopupShow = false

				uni.switchTab({
					url: '/pages/menu/menu'
				})
			}
		}
	}
</script>

<style lang="scss">
	.body {
		position: relative;
		z-index: 99999;
		margin: -40rpx 30rpx 0 30rpx;
		padding: 0 15rpx;
		background-color: white;
		border-radius: 14rpx;

		&__text {
			font-weight: bold;
			font-size: 30rpx;
			margin-top: 15rpx;
		}
	}

	.integral {
		display: flex;
		align-items: flex-end;
		padding: 20rpx;

		&__nav {
			color: $u-main-color;
			font-weight: bold;
			margin-bottom: 20rpx;
			font-size: 30rpx;

			text {
				font-size: 38rpx;
			}
		}

		&__desc {
			font-size: 24rpx;
			color: $u-type-info;
			margin-bottom: 10rpx;
		}
	}
	
	.grid-text{
		font-size: 38rpx;
		font-weight: bold;
	}
	
	.grid-desc{
		font-size: 24rpx;
		color: $u-type-info;
		margin-bottom: 30rpx;
	}

	.table-popup {
		padding: 40rpx 30rpx 0 30rpx;

		&__header {
			text-align: center;
			margin-bottom: 40rpx;
		}

		&__badge {
			display: inline-block;
			background-color: #EE2F37;
			color: #fff;
			font-size: 24rpx;
			padding: 6rpx 24rpx;
			border-radius: 20rpx;
			margin-bottom: 20rpx;
		}

		&__num {
			font-size: 56rpx;
			font-weight: bold;
			color: #303133;
			margin-bottom: 16rpx;
		}

		&__tip {
			font-size: 28rpx;
			color: #909399;
		}

		&__people-num {
			font-weight: bold;
			font-size: 28rpx;
		}
	}
</style>
