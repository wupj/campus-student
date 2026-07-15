import React from 'react'
import { View, Text } from '@tarojs/components'
import { Button, Avatar } from '@nutui/nutui-react-taro'

import './index.scss'

function My() {
  const menus = ['邀请得币', '回收分类', '平台规则', '帮助中心']
  return (
    <>
      <View className="header">
        <Avatar
          size="large"
          icon="https://img12.360buyimg.com/imagetools/jfs/t1/143702/31/16654/116794/5fc6f541Edebf8a57/4138097748889987.png"
          shape="round"
        />
        <View className="info">
          <Text className="name">斯文Jun_</Text>
          <Text className="text">
            <Text>关注 9</Text>
            <Text>粉丝 1000</Text>
          </Text>
        </View>
        <Button type="primary" size="small">
          信誉分： 80
        </Button>
      </View>

      <View className="stats">
        <View className="stats-item">
          <Text className="value">128</Text>
          <Text className="text">被赞</Text>
        </View>
        <View className="stats-item">
          <Text className="value">520</Text>
          <Text className="text">优尼币</Text>
        </View>
        <View className="stats-item">
          <Text className="value">￥86</Text>
          <Text className="text">赚入</Text>
        </View>
      </View>

      <View className="banner">
        <View>每日签到</View>
      </View>

      <View className="orders-card">
        <View>我的订单</View>
        <View className="icons">
          {['购买', '卖出', '发布', '收藏'].map(i => (
            <View key={i} className="iconItem">
              <View className="icon" />
              <Text className="text">{i}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="trade-card">
        <View>最近交易</View>
        <View className="trade">
          <View className="thumb" />
          <View className="info">
            <Text className="name">Apple Watch</Text>
            <Text className="text">交易成功</Text>
          </View>
        </View>
      </View>

      <View className="menu-card">
        {menus.map(m => (
          <View className="row" key={m}>
            <Text>{m}</Text>
            <Text>›</Text>
          </View>
        ))}
      </View>
    </>
  )
}

export default My
