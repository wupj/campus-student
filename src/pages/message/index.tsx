import React, { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { Tabs, Avatar } from '@nutui/nutui-react-taro'

import './index.scss'

interface MessageItem {
  id: number
  title: string
  content: string
  time: string
}

function Message() {
  const [tabs, setTabs] = useState(0)
  const [messageList, setMessageList] = useState<MessageItem[]>([
    {
      id: 1,
      title: '系统通知',
      content: '您的账号已安全登录',
      time: '10:30',
    },
    {
      id: 2,
      title: '活动提醒',
      content: '明天有春季运动会，请准时参加',
      time: '09:15',
    },
    {
      id: 3,
      title: '校园公告',
      content: '图书馆将于本周六进行系统维护',
      time: '昨天',
    },
    {
      id: 4,
      title: '课程通知',
      content: '高等数学将于本周五进行测验',
      time: '昨天',
    },
  ])

  return (
    <>
      <Tabs
        value={tabs}
        onChange={({ paneKey }) => {
          setTabs(paneKey)
        }}
      >
        <Tabs.TabPane title="订单消息" />
        <Tabs.TabPane title="互动消息" />
        <Tabs.TabPane title="宝库消息" />
        <Tabs.TabPane title="平台消息" />
      </Tabs>
      <View className="message-wrapper">
        {messageList.map(o => (
          <View key={o.id} className="message-item">
            <Avatar
              size="small"
              icon="https://img12.360buyimg.com/imagetools/jfs/t1/143702/31/16654/116794/5fc6f541Edebf8a57/4138097748889987.png"
              shape="round"
            />
            <Text className="item-text">
              <Text className="name">{o.title}</Text>
              <Text className="text">{o.content}</Text>
            </Text>
            <Text className="time">{o.time}</Text>
          </View>
        ))}
      </View>
    </>
  )
}

export default Message
