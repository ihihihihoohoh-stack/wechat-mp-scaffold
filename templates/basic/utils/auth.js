// utils/auth.js - 登录授权工具
const login = () => {
  return new Promise((resolve, reject) => {
    wx.login({
      success: (res) => {
        if (res.code) {
          resolve(res.code)
        } else {
          reject(new Error('登录失败: ' + res.errMsg))
        }
      },
      fail: reject
    })
  })
}

const checkSession = () => {
  return new Promise((resolve) => {
    wx.checkSession({
      success: () => resolve(true),
      fail: () => resolve(false)
    })
  })
}

const getUserProfile = () => {
  return new Promise((resolve, reject) => {
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: (res) => resolve(res.userInfo),
      fail: reject
    })
  })
}

module.exports = {
  login,
  checkSession,
  getUserProfile
}
