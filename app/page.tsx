"use client"
import React, { useEffect, useState } from 'react'
import { Typography, Divider, Button, Space, Card, Input, Avatar } from 'antd'

const { Title, Paragraph } = Typography

function page() {
    const [ name, setName ] = useState("Cherryl Callista C.")
    const [ desc, setDesc ] = useState("Sedang menjalani edukasi SMK jurusan RPL. Seorang bilingual, Bahasa dan English, dan sedang mempelajari Mandarin sebagai bahasa ketiga. Mencari kesempatan untuk mengasah keterampilan dan menerapkan pengetahuan RPL dalam proyek nyata.")

    const [ editing, setEditing ] = useState(false)

    return (
        <div className="flex items-center justify-center p-4 h-screen bg-slate-900">
            <Card 
                className="w-full max-w-2xl bg-white/10 rounded-lg border-white/20 shadow-xl border"
                style={{ color: 'white' }}
            >
                <div className="text-center flex flex-col gap-8 items-center">
                <Avatar size={120}/>

                {
                    editing ? 
                    <>
                        <Input size="large" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
                        <Input.TextArea rows={6} placeholder="Your description" value={desc} onChange={e => setDesc(e.target.value)} />
                    </>
                    :
                    <>
                        <Title level={2} className="text-white">{ name }</Title>
                        <Paragraph className="text-gray-200 leading-relaxed">
                            { desc }
                        </Paragraph>
                    </>
                }
                </div>

                <Divider className='border-gray-400 border' />

                <div className="flex justify-center">
                <Space size="middle">
                    <Button type="primary" onClick={() => setEditing(!editing)} >
                        { editing ? 'Save' : 'Edit' }
                    </Button>

                    <Button type="primary" danger disabled>
                        Delete
                    </Button>
                </Space>
                </div>
            </Card>
        </div>
    )
}

export default page
