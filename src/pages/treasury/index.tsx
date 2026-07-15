import React, { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { Tabs, Image, Tag } from '@nutui/nutui-react-taro'

import './index.scss'

function Treasury() {
  const [tabs, setTabs] = useState(0)
  const visits = ['球鞋装备营', '计算机学院', 'LAMER粉', '阿迪达斯']
  const joins = [
    {
      name: '球鞋装备营',
      text: '更新了1000个帖子',
    },
    {
      name: '计算机学院',
      text: '更新了1000个帖子',
    },
    {
      name: 'LAMER粉',
      text: '更新了1000个帖子',
    },
    {
      name: '阿迪达斯',
      text: '更新了1000个帖子',
    },
    {
      name: 'PPT制作',
      text: '更新了1000个帖子',
    },
    {
      name: 'UI/UX',
      text: '更新了1000个帖子',
    },
  ]

  return (
    <>
      <Tabs
        value={tabs}
        onChange={({ paneKey }) => {
          setTabs(paneKey)
        }}
      >
        <Tabs.TabPane title="我加入的" />
        <Tabs.TabPane title="找宝库" />
        <Tabs.TabPane title="找宝库" />
      </Tabs>
      <View className="mini-wrapper">
        <Text>常逛的宝库</Text>
        <View className="item-wrapper">
          {visits.map((o, i) => (
            <View className="item" key={i}>
              <Image width="36" height="36" fit="contain" />
              <Text className="item-text">{o}</Text>
            </View>
          ))}
        </View>
      </View>
      <View className="join-wrapper">
        <Text>我加入的宝库</Text>
        <View className="item-wrapper">
          {joins.map((o, i) => (
            <View className="item" key={i}>
              <Image width="36" height="36" fit="contain" />
              <Text className="item-text">
                <Text className="name">{ o.name }</Text>
                <Text className="text">{ o.text }</Text>
              </Text>
              <Tag type="primary">进宝库</Tag>
            </View>
          ))}
        </View>
      </View>
    </>
  )
}

export default Treasury
