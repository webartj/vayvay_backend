import React, { useEffect, useMemo } from 'react'
import { useRouter } from 'next/router'
import { baseURL } from '../util/config'
import styles from './share.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { getAppLinks } from '../store/settingSlice'

const IOS_APP_LINK = 'https://apps.apple.com' // TODO: replace with real App Store URL
const ANDROID_APP_LINK = 'https://play.google.com' // TODO: replace with real Play Store URL

const slugify = (text = '') => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const buildWebDestination = (params = {}, websiteUrl = '') => {
  const { pageRoutes, id, episodeNumber, movieName } = params

  if (!pageRoutes || !id) {
    return websiteUrl || baseURL
  }

  const slug = slugify(movieName || '')

  if (pageRoutes === 'episode') {
    const ep = episodeNumber || 1
    return `${websiteUrl || baseURL}episodes/episode-${ep}-${slug}-${id}`
  }

  if (pageRoutes === 'movie') {
    return `${websiteUrl || baseURL}movie/${slug}-${id}`
  }

  return websiteUrl || baseURL
}

const SharePage = () => {
  const router = useRouter()
  const { pageRoutes, id, episodeNumber, movieName } = router.query
  const dispatch = useDispatch()
  const { appLinks } = useSelector((state) => state.setting)

  useEffect(() => {
    dispatch(getAppLinks())
  }, [dispatch])

  const webDestination = useMemo(() => {
    if (!router.isReady || !appLinks?.websiteUrl) {
      return appLinks?.websiteUrl || baseURL
    }

    return buildWebDestination({
      pageRoutes,
      id,
      episodeNumber,
      movieName,
    }, appLinks?.websiteUrl)
  }, [router.isReady, appLinks?.websiteUrl, pageRoutes, id, episodeNumber, movieName])

  const handleGoToWeb = () => {
    if (typeof window !== 'undefined') {
      window.open(webDestination, '_blank', 'noopener,noreferrer')
    }
  }

  const handleGoToIos = () => {
    if (typeof window === 'undefined') return
    window.open(IOS_APP_LINK, '_blank', 'noopener,noreferrer')
  }

  const handleGoToAndroid = () => {
    if (typeof window === 'undefined') return
    window.open(ANDROID_APP_LINK, '_blank', 'noopener,noreferrer')
  }

  const isWebButtonDisabled = !router.isReady

  return (
    <div className={styles.page}>
      <div className={styles.gradientBackground}>
        <img
          src="/images/download-bg-top.png"
          alt=""
          className={styles.downloadBgTop}
        />

        <div className={styles.container}>
          <div className={styles.content}>

            {/* LEFT CONTENT */}
            <div className={styles.textColumn}>
              <h1 className={styles.heading}>
                <span className={styles.gradientText}>
                  Experience Stories
                </span>
                <span className={styles.normalText}>
                  On the Go
                </span>
              </h1>

              <p className={styles.subheading}>
                Discover a world of romance, mystery, and thrilling stories with App. Enjoy exclusive content, smooth reading, and regular updates — all in one place. Download app today and enjoy unlimited entertainment anytime, anywhere.
              </p>

              {/* Buttons */}
              <div className={styles.ctaRow}>
                <button onClick={() => typeof window !== 'undefined' && window.open(appLinks?.iosAppLink, '_blank')} className={styles.storeButton}>
                  <img src="/images/appStore.svg" className={styles.icon} />
                  <div>
                    <div className={styles.storeLabelTop}>Download on the</div>
                    <div className={styles.storeLabelBottom}>App Store</div>
                  </div>
                </button>

                <button onClick={() => typeof window !== 'undefined' && window.open(appLinks?.androidAppLink, '_blank')} className={styles.storeButtonPurple}>
                  <img src="/images/playStoree.svg" className={styles.icon} />
                  <div>
                    <div className={styles.storeLabelTop}>Get it on</div>
                    <div className={styles.storeLabelBottom}>Play Store</div>
                  </div>
                </button>

                <button onClick={handleGoToWeb} className={styles.storeButtonPurple}>
                  <img src="/images/web.svg" className={styles.icon} style={{ color: 'white' }} />
                  <div>
                    <div className={styles.storeLabelTop}>Visit our</div>
                    <div className={styles.storeLabelBottom}>Website</div>
                  </div>
                </button>
              </div>

              {/* Features */}
              <div className={styles.featuresWrapper}>
                <p className={styles.featuresTitle}>
                  Available on all major platforms
                </p>

                <div className={styles.featuresRow}>
                  <span>✓ Free Download</span>
                  <span>✓ Regular Updates</span>
                  <span>✓ 24/7 Support</span>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className={styles.imageColumn}>
              <img
                src="/images/phoneMockup.png"
                alt="preview"
                className={styles.phoneImage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SharePage