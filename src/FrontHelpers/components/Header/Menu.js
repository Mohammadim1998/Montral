'use client'
import React from 'react'
import Link from 'next/link'

//Components
import FrontLang from '../../Funcs/Langs/FrontLang.js'

function Menu() {
    const lng = FrontLang('menu')

    const menuItems = [
        { id: 1, title: lng('home'), href: '/', child: [] },
        { 
            id: 2, title: 'بلاگ', href: '/blog', child: [
                { id: 11, title: 'آیتم دوم یک', href: '', child: [
                    { id: 13, title: 'آیتم دوم یک یک', href: '', child: [] },
                    { id: 14, title: 'آیتم دوم یک دو', href: '', child: [] },
                ]},
                { id: 12, title: 'آیتم دوم دو', href: '', child: [] },
                { id: 15, title: 'آیتم دوم سه', href: '', child: [] },
            ]
        },
        { id: 3, title: 'پشتیبانی', href: '/support', child: [] },
        { id: 4, title: 'درباره ما', href: '/aboutUs', child: [] },
        { id: 5, title: 'ثبت نام کسب و کار', href: '/business-register/', child: [] },
    ]

    return (
        <ul className="h-full flex gap-6 text-lg shrink-0 lg:gap-5 md:text-base sm:hidden">
            {menuItems.map((item) => (
                <li key={item.id} className="relative px-4 leading-[40px] group/main cursor-pointer hover:bg-primary hover:text-white rounded-lg lg:px-0">
                    <Link href={item.href}>{item.title}</Link>
                    
                    {item.child.length > 0 && (
                        <ul className="hidden absolute text-black bg-white rounded-lg p-3 shadow-md border-t border-t-primary top-[99%] right-0 w-40 group-hover/main:block">
                            {item.child.map((childItem) => (
                                <li key={childItem.id} className="relative px-4 group/level2 hover:bg-primary hover:text-white rounded-lg lg:px-0">
                                    <Link href={childItem.href}>{childItem.title}</Link>

                                    {childItem.child.length > 0 && (
                                        <ul className="hidden absolute text-black bg-white rounded-lg p-3 shadow-md border-t border-t-primary top-0 right-[100%] w-40 group-hover/level2:block">
                                            {childItem.child.map((chItm) => (
                                                <li key={chItm.id} className="px-4 hover:bg-primary hover:text-white rounded-lg lg:px-0">
                                                    <Link href={chItm.href}>{chItm.title}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </li>
            ))}
        </ul>
    )
}

export default Menu
