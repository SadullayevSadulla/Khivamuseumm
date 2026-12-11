import React, { useEffect, useRef, useState } from 'react'
import "./galereya.css"
import 'lightgallery/css/lightgallery.css'
import lightGallery from 'lightgallery'
import { Icons } from "../../../icons/icons";
import api from '../../../api';
import { useTranslation } from 'react-i18next';
import Loader from '../../../components/Loader/loader';
import { Link } from 'react-router-dom';

const Galereya = () => {
    const { t } = useTranslation();
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const galleryRef = useRef(null)
    const lightGalleryRef = useRef(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get("/gallery")
                setData(Array.isArray(res?.data?.data) ? res.data.data : [])
            } catch {
                setError(t('home.error'))
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [t])

    const galleryItems = data
        .filter((item) => item && (item.url || item.img || item.image || item.src))
        .map((item) => {
            const imageUrl = item.url || item.img || item.image || item.src
            return {
                src: imageUrl,
                thumb: imageUrl,
            }
        })

    useEffect(() => {
        if (!galleryRef.current || galleryItems.length === 0) return

        lightGalleryRef.current = lightGallery(galleryRef.current, {
            dynamic: true,
            dynamicEl: galleryItems,
            download: false,
            counter: true,
        })

        return () => {
            lightGalleryRef.current?.destroy()
            lightGalleryRef.current = null
        }
    }, [data])

    if (loading) return <Loader fullHeight={false} />
    if (error) return <p>{error}</p>

    const openImage = (event, imageUrl) => {
        event.preventDefault()
        const index = galleryItems.findIndex((item) => item.src === imageUrl)
        if (index !== -1) lightGalleryRef.current?.openGallery(index)
    }

    const renderImage = (item) => {
        if (!item) return null

        const imageUrl = item.url || item.img || item.image || item.src
        if (!imageUrl) return null

        return (
            <a
                key={item.id || imageUrl}
                href={imageUrl}
                className="gallery-item gallery-image"
                data-lg-size="1400-900"
                onClick={(event) => openImage(event, imageUrl)}
            >
                <img src={imageUrl} alt={`gallery-${item.id || 'item'}`} loading="lazy" />
                <span className="gallery-zoom" aria-hidden="true" />
            </a>
        )
    }

    return (
        <div className='container'>
            <div className="galereya kh-section" ref={galleryRef}>
                <div className="img_top">
                    <div className="kh-head kh-head--left">
                        <p className="kh-eyebrow">{t('home.eyebrow.gallery')}</p>
                        <h1 className="kh-title">{t('home.galleryTitle')}</h1>
                        <div className="kh-ornament" aria-hidden="true"><i /></div>
                    </div>
                    <Link to="/gallery" className='kh-btn'>{t('home.more')}<Icons.rightIcon height="1em" /></Link>
                </div>
                <div className="gallery-mosaic">
                    <div className="gallery-left">
                        {renderImage(data[0])}
                        {renderImage(data[4])}
                        {renderImage(data[5])}
                    </div>
                    <div className="gallery-right">
                        {renderImage(data[1])}
                        <div className="gallery-middle">
                            {renderImage(data[2])}
                            {renderImage(data[3])}
                        </div>
                        {renderImage(data[6])}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Galereya