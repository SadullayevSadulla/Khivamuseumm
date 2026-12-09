import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import "./employees.css"
import api from '../../api'
import { FiCalendar } from 'react-icons/fi'
import Loader from '../../components/Loader/loader'
import { formatSiteDate } from '../../utils/date'

const getSafeText = (value) => {
    if (typeof value === 'string') return value
    if (Array.isArray(value)) return value.join(', ')
    if (value && typeof value === 'object') {
        return (
            value.en ||
            value.ru ||
            value.uz ||
            value['en-US'] ||
            Object.values(value)[0] ||
            ''
        )
    }
    return ''
}

const formatDate = (dateString) => formatSiteDate(dateString, 'uz', 'short')

const Employees = () => {
    const { t } = useTranslation()
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/employees')
                setData(Array.isArray(res?.data?.data) ? res.data.data : [])
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message)
                } else {
                    setError('Xatolik')
                }
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    if (loading) return <Loader />
    if (error) return <p className="emp_error">{error}</p>

    return (
        <section className="emp">
            <div className="container">
                <div className="kh-head emp_head">
                    <h1 className="kh-title">{t('header.employees')}</h1>
                    <div className="kh-ornament"><i /></div>
                </div>

                {data.length === 0 ? (
                    <p className="emp_empty">Hozircha xodimlar mavjud emas.</p>
                ) : (
                    <div className="emp_grid">
                        {data.map((employee, index) => {
                            const fullName = getSafeText(employee.fullName) || "Noma'lum xodim"
                            const position = getSafeText(employee.position) || 'Xodim'
                            const birthDate = formatDate(employee.birthDate || employee.birthday)
                            const image = employee.images?.[0]?.url || employee.images?.[0]?.src || employee.images?.[0]?.image || ''
                            const initials = fullName
                                .split(' ')
                                .filter(Boolean)
                                .slice(0, 1)
                                .map((part) => part[0]?.toUpperCase() || '')
                                .join('') || 'X'

                            return (
                                <article
                                    key={employee.id || `${fullName}-${index}`}
                                    className="emp_card"
                                    style={{ '--i': Math.min(index, 8) }}
                                >
                                    <div className="emp_media">
                                        {image ? (
                                            <img src={image} alt={fullName} className="emp_img" loading="lazy" />
                                        ) : (
                                            <div className="emp_initials">{initials}</div>
                                        )}
                                    </div>

                                    {birthDate && (
                                        <span className="emp_date">
                                            <FiCalendar />
                                            <span className="emp_date_text">
                                                <small>{t('employees.birthDate', "Tug'ilgan sana")}</small>
                                                <b>{birthDate}</b>
                                            </span>
                                        </span>
                                    )}

                                    <span className="emp_idx">{String(index + 1).padStart(2, '0')}</span>

                                    <div className="emp_info">
                                        <h3>{fullName}</h3>
                                        <span className="emp_rule" />
                                        <p className="emp_role">{position}</p>
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                )}
            </div>
        </section>
    )
}

export default Employees