import { useEffect, useRef } from 'react'
import type { RefObject, SVGProps } from 'react'

type PlanetHighlight = {
  name: string
  tagline: string
  description: string
  meta: string[]
  traits: string[]
  accent: string
  halo: string
}

type MissionModule = {
  title: string
  description: string
  footnote: string
  Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element
}

const planetHighlights: PlanetHighlight[] = [
  {
    name: 'Mercury',
    tagline: 'Quán quân tốc độ',
    description:
      'Hành tinh nhỏ nhất, nóng bỏng bởi khoảng cách chỉ 58 triệu km tới Mặt Trời.',
    meta: ['Quỹ đạo: 87.9 ngày', 'Nhiệt độ: -173°C đến 427°C'],
    traits: [
      'Một ngày dài gấp 176 lần Trái Đất',
      'Không khí loãng, bề mặt đầy hố va chạm',
    ],
    accent: 'rgba(255, 187, 86, 0.6)',
    halo: 'rgba(255, 187, 86, 0.18)',
  },
  {
    name: 'Venus',
    tagline: 'Nữ hoàng khí quyển',
    description:
      'Mặt trời thứ hai, bị bao phủ bởi lớp mây acid dày đặc phản chiếu ánh sáng.',
    meta: ['Quỹ đạo: 225 ngày', 'Áp suất: gấp 92 lần Trái Đất'],
    traits: [
      'Quay ngược chiều và chậm chạp',
      'Hiệu ứng nhà kính mạnh nhất Hệ Mặt Trời',
    ],
    accent: 'rgba(255, 136, 197, 0.6)',
    halo: 'rgba(255, 136, 197, 0.18)',
  },
  {
    name: 'Earth',
    tagline: 'Ngôi nhà xanh',
    description:
      'Duy nhất tới nay sở hữu sự sống, cân bằng tinh tế giữa biển, khí quyển, và từ trường.',
    meta: ['Quỹ đạo: 365 ngày', 'Vệ tinh: 1 (Mặt Trăng)'],
    traits: [
      '71% bề mặt là nước',
      'Từ quyển bảo vệ khỏi bức xạ Mặt Trời',
    ],
    accent: 'rgba(86, 213, 255, 0.6)',
    halo: 'rgba(86, 213, 255, 0.18)',
  },
  {
    name: 'Mars',
    tagline: 'Hành tinh đỏ',
    description:
      'Khung cảnh hoang mạc lạnh giá, núi lửa Olympus Mons cao nhất Hệ Mặt Trời.',
    meta: ['Quỹ đạo: 687 ngày', 'Trọng lực: 38% Trái Đất'],
    traits: [
      'Từng có nước chảy trên bề mặt',
      'Hai vệ tinh nhỏ Phobos và Deimos',
    ],
    accent: 'rgba(255, 125, 96, 0.6)',
    halo: 'rgba(255, 125, 96, 0.18)',
  },
  {
    name: 'Jupiter',
    tagline: 'Gã khổng lồ khí',
    description:
      'Hành tinh lớn nhất, với Vết Đỏ Lớn – cơn bão tồn tại hàng trăm năm.',
    meta: ['Đường kính: 142.984 km', 'Vệ tinh: 92+'],
    traits: [
      'Từ trường mạnh hơn Trái Đất 20.000 lần',
      'Vành đai mỏng bao quanh khí quyển',
    ],
    accent: 'rgba(255, 194, 136, 0.6)',
    halo: 'rgba(255, 194, 136, 0.18)',
  },
  {
    name: 'Saturn',
    tagline: 'Vũ khúc vành đai',
    description:
      'Chiếc nhẫn băng đá vĩ đại, phản chiếu ánh sáng tạo nên sắc vàng huyền ảo.',
    meta: ['Vệ tinh: 145+', 'Một ngày: 10 giờ 33 phút'],
    traits: [
      'Vành đai trải dài hàng trăm nghìn km',
      'Khí quyển chủ yếu hydro và heli',
    ],
    accent: 'rgba(241, 211, 148, 0.6)',
    halo: 'rgba(241, 211, 148, 0.18)',
  },
]

const missionModules: MissionModule[] = [
  {
    title: 'Bản đồ quỹ đạo',
    description:
      'Hiển thị quỹ đạo và vị trí tương đối của các hành tinh theo thời gian thực, giúp người xem theo dõi từng chuyển động.',
    footnote: 'Live Orbit Sync',
    Icon: OrbitIcon,
  },
  {
    title: 'Chế độ kể chuyện',
    description:
      'Tạo lộ trình tham quan tuỳ chỉnh với spotlight, chú thích, và nhạc nền để dẫn dắt chuyến du lịch vũ trụ.',
    footnote: 'Story Layers',
    Icon: SparkIcon,
  },
  {
    title: 'Phòng thí nghiệm khí quyển',
    description:
      'So sánh chồng lớp về nhiệt độ, thành phần khí, trọng lực và thời tiết mỗi hành tinh chỉ với một cú click.',
    footnote: 'Atmos Lab',
    Icon: TelescopeIcon,
  },
]

const interactiveHighlights = [
  'Chạm, xoay và thu phóng mô hình hành tinh chất lượng cao.',
  'Chuyển động parallax và ánh sáng động phản ứng theo chuột.',
  'Chế độ tua nhanh thời gian để xem quỹ đạo các hành tinh giao thoa.',
]

export default function Home() {
  const heroRef = useRef<HTMLElement | null>(null)

  useHeroParallax(heroRef)
  useScrollReveal()

  return (
    <div className="page-shell">
      <main>
        <section id="hero" ref={heroRef} className="hero">
          <span
            className="glow-orb"
            style={{
              width: '420px',
              height: '420px',
              top: '-160px',
              right: '-120px',
              background: 'radial-gradient(circle, rgba(93,107,255,0.45), transparent 70%)',
            }}
          />
          <span
            className="glow-orb"
            style={{
              width: '360px',
              height: '360px',
              bottom: '-140px',
              left: '-80px',
              background: 'radial-gradient(circle, rgba(255,92,244,0.4), transparent 70%)',
            }}
          />

          <div className="hero-inner">
            <div className="hero-copy scroll-reveal">
              <span className="hero-eyebrow tag">
                <SparkIcon />
                Solar Genesis Lab
              </span>
              <h1 className="hero-title">
                Khởi động hành trình khám phá Hệ Mặt Trời 3D đa giác quan
              </h1>
              <p className="hero-description">
                Đắm mình trong không gian phi trọng lực, điều khiển từng quỹ đạo
                và cảm nhận nhịp thở của các hành tinh với nền tảng trải nghiệm
                được thiết kế theo phong cách futuristic.
              </p>
              <div className="hero-cta">
                <button className="cta-button">Bắt đầu ngay</button>
                <button className="cta-button secondary">Join the experience</button>
              </div>
              <div className="hero-meta">
                <div className="metric">
                  <strong>08</strong>
                  <span>Hành tinh</span>
                </div>
                <div className="metric">
                  <strong>200+</strong>
                  <span>Vệ tinh &amp; tiểu hành tinh</span>
                </div>
                <div className="metric">
                  <strong>360°</strong>
                  <span>Khám phá tự do</span>
                </div>
              </div>
            </div>

            <div className="hero-visual scroll-reveal">
              <span className="trail" />
              <span
                className="ring"
                style={{
                  animationDuration: '14s',
                  opacity: 0.6,
                }}
              />
              <span
                className="ring"
                style={{
                  width: '140%',
                  animationDuration: '22s',
                  opacity: 0.35,
                  borderColor: 'rgba(93, 107, 255, 0.24)',
                }}
              />
              <div className="planet" />
              <span className="moon" />
            </div>
          </div>
        </section>

        <section id="interactive" className="section interactive-section">
          <span
            className="glow-orb"
            style={{
              width: '380px',
              height: '380px',
              top: '-160px',
              right: '10%',
              background: 'radial-gradient(circle, rgba(86,213,255,0.35), transparent 70%)',
            }}
          />
          <div className="section-heading scroll-reveal">
            <span className="tag">Trải nghiệm 3D</span>
            <h2 className="section-title">Điều khiển vũ trụ bằng đầu ngón tay</h2>
            <p className="section-description">
              Phần trình diễn tương tác được dựng bằng công cụ 3D thời gian thực,
              hỗ trợ chuyển động parallax và ánh sáng động dựa trên chuyển động của bạn.
            </p>
          </div>
          <div className="interactive-layout">
            <div className="interactive-copy scroll-reveal">
              <p>
                Tùy biến ánh sáng, góc nhìn và tốc độ thời gian ngay trên trình duyệt
                để kể câu chuyện về sự hình thành của Hệ Mặt Trời.
              </p>
              <ul>
                {interactiveHighlights.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="hero-cta" style={{ marginTop: '1.6rem' }}>
                <button className="cta-button">Khám phá mô hình 3D</button>
                <button className="cta-button secondary">Tải tài liệu dự án</button>
              </div>
            </div>
            <div className="interactive-frame scroll-reveal">
              <iframe
                title="Solar System Interactive Model"
                src="https://prod.spline.design/6JGrSKJD1l54q9Wb/scene.splinecode"
                allow="autoplay; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="planets" className="section">
          <div className="section-heading scroll-reveal">
            <span className="tag">Atlas hành tinh</span>
            <h2 className="section-title">Hồ sơ hành tinh được kể lại bằng ánh sáng</h2>
            <p className="section-description">
              Mỗi card là một lát cắt cận cảnh: màu sắc mô phỏng phổ ánh sáng, mô tả ngắn gọn
              và thông số cô đọng giúp người xem ghi nhớ nhanh chóng.
            </p>
          </div>
          <div className="planet-grid">
            {planetHighlights.map((planet, index) => (
              <article
                key={planet.name}
                className="planet-card glass-panel scroll-reveal"
                style={{
                  borderColor: planet.accent,
                  background: `linear-gradient(160deg, rgba(12,16,31,0.85), ${planet.halo})`,
                  '--reveal-delay': `${Math.min(index * 0.08, 0.32)}s` as string,
                }}
              >
                <header>
                  <span
                    className="tag"
                    style={{
                      borderColor: planet.accent,
                      color: planet.accent,
                      background: 'transparent',
                    }}
                  >
                    {planet.tagline}
                  </span>
                  <h3 className="planet-name">{planet.name}</h3>
                  <p>{planet.description}</p>
                  <div className="planet-meta">
                    {planet.meta.map((info) => (
                      <span key={info}>{info}</span>
                    ))}
                  </div>
                </header>
                <ul className="planet-traits">
                  {planet.traits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="mission" className="section">
          <div className="section-heading scroll-reveal">
            <span className="tag">Công cụ nâng cao</span>
            <h2 className="section-title">Thêm lớp chuyển động, thêm chiều sâu cảm xúc</h2>
            <p className="section-description">
              Từ visual storyteller đến giáo viên STEM, bạn có thể tuỳ biến trải nghiệm,
              gắn kết dữ liệu khoa học và chuyển động cinematic trong cùng một nền tảng.
            </p>
          </div>
          <div className="mission-grid">
            {missionModules.map((module, index) => (
              <article
                key={module.title}
                className="mission-card scroll-reveal"
                style={{ '--reveal-delay': `${Math.min(index * 0.12, 0.36)}s` as string }}
              >
                <module.Icon />
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <footer>{module.footnote}</footer>
              </article>
            ))}
          </div>
        </section>

        <section id="cta" className="section cta-section">
          <div className="cta-panel glass-panel scroll-reveal">
            <span className="tag">Bắt đầu phóng</span>
            <h2>Chuẩn bị thiết kế trải nghiệm vũ trụ cho thế hệ tiếp theo</h2>
            <p>
              Gửi yêu cầu demo, nhận bộ toolkit UI và nhận tư vấn để biến ý tưởng của bạn thành
              một chuyến du hành đa giác quan đầy cảm hứng.
            </p>
            <div className="cta-actions">
              <button className="cta-button">Đặt lịch demo</button>
              <button className="cta-button secondary">Xem tài liệu thiết kế</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2025 Solar Odyssey Lab. Made for dreamers &amp; explorers.</span>
        <div>
          <a href="#planets">Atlas hành tinh</a> · <a href="#interactive">Trải nghiệm 3D</a> ·{' '}
          <a href="#cta">Liên hệ</a>
        </div>
      </footer>
    </div>
  )
}

function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.scroll-reveal'))
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -5%',
      },
    )

    elements.forEach((el, index) => {
      if (!el.style.getPropertyValue('--reveal-delay')) {
        el.style.setProperty('--reveal-delay', `${Math.min(index * 0.08, 0.4)}s`)
      }
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])
}

function useHeroParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const heroElement = ref.current
    if (!heroElement) return

    let raf = 0

    const handlePointer = (event: PointerEvent) => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const { innerWidth, innerHeight } = window
        const offsetX = event.clientX / innerWidth - 0.5
        const offsetY = event.clientY / innerHeight - 0.5

        heroElement.style.setProperty('--tilt-x', `${offsetX * 10}deg`)
        heroElement.style.setProperty('--tilt-y', `${-offsetY * 8}deg`)
        heroElement.style.setProperty('--spot-x', `${event.clientX}px`)
        heroElement.style.setProperty('--spot-y', `${event.clientY}px`)
      })
    }

    const recenter = () => {
      const { innerWidth, innerHeight } = window
      heroElement.style.setProperty('--spot-x', `${innerWidth / 2}px`)
      heroElement.style.setProperty('--spot-y', `${innerHeight * 0.4}px`)
    }

    recenter()
    window.addEventListener('pointermove', handlePointer)
    window.addEventListener('resize', recenter)

    return () => {
      window.removeEventListener('pointermove', handlePointer)
      window.removeEventListener('resize', recenter)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref])
}

function SparkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3.5 13.9 9l5.5 1.3-5.5 1.4L12 17.5l-2-5.8L4.5 10.3 10 9z"
      />
    </svg>
  )
}

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 10.5 3.2 3.2 7.8-7.4" />
    </svg>
  )
}

function OrbitIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <circle cx={12} cy={12} r={2.5} />
      <path
        strokeLinecap="round"
        d="M20.5 4.9c-3.4-1.8-8.7-.4-13 3.3S-1 16.1 2.4 17.9 11.1 18.3 15.5 15 23 6.6 20.5 4.9Z"
      />
    </svg>
  )
}

function TelescopeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 10.5 16.8 6l2.2 5.9-12.8 4.5L4 10.5Zm4.2 7.7 2 2.8m4.6-4 2.6 3.6M11 12l2.8 3.2"
      />
      <circle cx={17.3} cy={5.6} r={1.6} />
    </svg>
  )
}
