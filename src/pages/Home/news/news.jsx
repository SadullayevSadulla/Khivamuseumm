import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FiCalendar, FiEye } from 'react-icons/fi';
import api from '../../../api';
import Loader from '../../../components/Loader/loader';
import { formatSiteDate } from '../../../utils/date';
import './news.css';

const getLocalizedText = (value, language) => {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';

  const localizedValue = value[language] || value.uz || value.en || value.ru;
  return typeof localizedValue === 'string' ? localizedValue : '';
};

const formatDate = (value, language) => formatSiteDate(value, language, 'long')

const News = ({ showDetails = false }) => {
  const { i18n, t } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'uz').split('-')[0];
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCurrent = true;

    const fetchData = async () => {
      try {
        const params = showDetails ? undefined : { page: 1, limit: 100 };
        const res = await api.get('/news', { params });
        const items = Array.isArray(res?.data?.data) ? res.data.data : [];

        if (showDetails) {
          if (isCurrent) setData(items);
          return;
        }

        const lastPage = Math.max(1, Number(res?.data?.meta?.lastPage) || 1);
        const remainingPages = await Promise.all(
          Array.from({ length: lastPage - 1 }, (_, index) =>
            api.get('/news', { params: { page: index + 2, limit: 100 } })
          )
        );
        const allItems = items.concat(
          ...remainingPages.map((page) =>
            Array.isArray(page?.data?.data) ? page.data.data : []
          )
        );

        if (isCurrent) setData(allItems);
      } catch {
        if (isCurrent) setError(t('home.error'));
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    fetchData();
    return () => {
      isCurrent = false;
    };
  }, [showDetails, t]);

  if (loading) {
    return (
      <div className="container">
        <div className="news mt-25">
          <Loader fullHeight={false} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="news mt-25">
              <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <section className="news_bg">
    <div className="container">
      <div className="news kh-section">
        <div className="kh-head news-heading">
          <p className="kh-eyebrow">{t('home.eyebrow.news')}</p>
          <h1 className="kh-title">{t('news.title')}</h1>
          <div className="kh-ornament" aria-hidden="true"><i /></div>
        </div>

        <div className="news-grid">
          {data.slice(0,4).map((item) => {
            const mainImage = item?.images?.find((img) => img.mainImage === true);
            const imageUrl = mainImage?.url || item?.images?.[0]?.url || '';
            const title = getLocalizedText(item?.title, currentLang) || t('news.title');
            const detailId = item.slug || item.id;

            return (
              <article className="news-card" key={item.id || item.slug || item.title}>
                <Link
                  to={`/news/${encodeURIComponent(detailId)}`}
                  className="news-card__link"
                  aria-label={`${title} — ${t('home.more')}`}
                >
                  {imageUrl ? (
                    <img src={imageUrl} alt={title} loading="lazy" />
                  ) : (
                    <div className="news-card__placeholder">{t('home.noImage')}</div>
                  )}
                  <div className="news-card__body">
                    <div className="news-meta">
                      <span className="news-meta__item">
                        <FiCalendar />
                        {formatDate(item.createdAt, currentLang)}
                      </span>
                      <span className="news-meta__item">
                        <FiEye />
                        {item.views ?? 0}
                      </span>
                    </div>

                    <h3>{title}</h3>
                    {showDetails && (
                      <span className="news-link-btn">{t('home.more')} <span aria-hidden="true">→</span></span>
                    )}
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </div>
    </section>
  );
};

export default News;