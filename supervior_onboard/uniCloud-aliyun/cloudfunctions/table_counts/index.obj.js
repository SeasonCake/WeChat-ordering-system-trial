const db = uniCloud.database()
const tableCollection = db.collection('table_num')

const WX_APPID = process.env.WX_APPID || 'YOUR_WX_APPID'
const WX_SECRET = process.env.WX_SECRET || 'YOUR_WX_SECRET'

async function getAccessToken() {
	const url =
		`https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${WX_APPID}&secret=${WX_SECRET}`

	const res = await uniCloud.httpclient.request(url, {
		method: 'GET',
		dataType: 'json'
	})

	if (res.data && res.data.access_token) {
		return res.data.access_token
	}
	throw new Error('获取access_token失败: ' + JSON.stringify(res.data))
}

async function generateQRCodeInternal(tableNumber) {
	if (!tableNumber || tableNumber < 1) {
		return { errCode: 'PARAM_ERROR', errMsg: '请提供有效的桌号' }
	}

	const accessToken = await getAccessToken()
	const scene = `table=${tableNumber}`

	const qrRes = await uniCloud.httpclient.request(
		`https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=${accessToken}`, {
			method: 'POST',
			contentType: 'json',
			data: {
				scene: scene,
				page: 'pages/index/index',
				check_path: false,
				env_version: 'develop',
				width: 430
			}
		}
	)

	const contentType = (qrRes.headers['content-type'] || '').toLowerCase()
	if (contentType.includes('json')) {
		const errData = JSON.parse(qrRes.data.toString())
		return {
			errCode: errData.errcode,
			errMsg: '生成小程序码失败: ' + errData.errmsg
		}
	}

	const cloudPath = `qrcode/table_${tableNumber}.png`
	const uploadRes = await uniCloud.uploadFile({
		cloudPath: cloudPath,
		fileContent: qrRes.data
	})

	const record = {
		table_number: tableNumber,
		qrcode_url: uploadRes.fileID,
		scene: scene,
		create_time: Date.now()
	}

	const existing = await tableCollection.where({
		table_number: tableNumber
	}).get()

	if (existing.data && existing.data.length > 0) {
		await tableCollection.doc(existing.data[0]._id).update(record)
	} else {
		await tableCollection.add(record)
	}

	return {
		errCode: 0,
		errMsg: '生成成功',
		data: {
			table_number: tableNumber,
			qrcode_url: uploadRes.fileID
		}
	}
}

module.exports = {
	_before: function() {},

	async generateQRCode(tableNumber) {
		return await generateQRCodeInternal(tableNumber)
	},

	async batchGenerate(totalTables) {
		if (!totalTables || totalTables < 1) {
			return { errCode: 'PARAM_ERROR', errMsg: '请提供有效的桌数' }
		}

		const results = []
		for (let i = 1; i <= totalTables; i++) {
			try {
				const result = await generateQRCodeInternal(i)
				results.push(result)
			} catch (err) {
				results.push({
					errCode: 'GENERATE_FAILED',
					errMsg: `桌号${i}生成失败: ${err.message}`,
					data: { table_number: i }
				})
			}
		}

		return {
			errCode: 0,
			errMsg: `批量生成完成，共${totalTables}桌`,
			data: results
		}
	},

	async getTableInfo(tableNumber) {
		const res = await tableCollection.where({
			table_number: tableNumber
		}).get()

		if (res.data && res.data.length > 0) {
			return { errCode: 0, data: res.data[0] }
		}
		return { errCode: 'NOT_FOUND', errMsg: '未找到该桌号信息' }
	}
}
