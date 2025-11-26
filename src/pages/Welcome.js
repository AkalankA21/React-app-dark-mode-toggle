import React from 'react';
import { Link } from 'react-router-dom';
import SonolaLogo from '../assets/sonola-logo.svg';
import { useTheme } from '../contexts/ThemeContext';

function Welcome() {
  const { isDark, toggleTheme } = useTheme();

  const colors = isDark
    ? {
        pageBg: '#0b0b0d',
        leftBg: '#1b1c1f',
        text: '#ffffff',
        subtext: '#b9bbc2',
        cardBg: 'rgba(255,255,255,0.06)',
        cardBorder: 'rgba(255,255,255,0.12)',
        progressInactive: 'rgba(255,255,255,0.25)',
        buttonGrad: 'linear-gradient(90deg, #7c3aed 0%, #2563eb 100%)',
        buttonGradHover: 'linear-gradient(90deg, #8b5cf6 0%, #1d4ed8 100%)',
        rightGradient: 'radial-gradient(1200px 800px at 65% 40%, #0f172a 0%, #0a0f24 30%, #0a0a18 60%, #000 100%), linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)'
      }
    : {
        pageBg: '#f6f7fb',
        leftBg: '#ffffff',
        text: '#0f172a',
        subtext: '#475569',
        cardBg: '#f4f6fb',
        cardBorder: 'rgba(2,6,23,0.08)',
        progressInactive: 'rgba(15,23,42,0.15)',
        buttonGrad: 'linear-gradient(90deg, #7c3aed 0%, #3b82f6 100%)',
        buttonGradHover: 'linear-gradient(90deg, #8b5cf6 0%, #2563eb 100%)',
        rightGradient: 'linear-gradient(135deg, #e6eefc 0%, #cfe0ff 30%, #cfd4ff 60%, #e8e1ff 100%)'
      };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: colors.pageBg,
      backgroundImage: isDark
        ? 'radial-gradient(600px 400px at 10% 10%, rgba(124,58,237,0.15), transparent 60%), radial-gradient(800px 500px at 90% -10%, rgba(37,99,235,0.12), transparent 60%)'
        : 'radial-gradient(800px 500px at -10% -10%, rgba(124,58,237,0.10), transparent 60%), radial-gradient(900px 700px at 110% 0%, rgba(59,130,246,0.10), transparent 60%)',
      fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji'
    }}>
      {/* Left Content Section */}
      <div style={{
        flex: 1,
        backgroundColor: colors.leftBg,
        padding: '64px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        boxShadow: isDark ? 'inset 0 1px 0 rgba(255,255,255,0.04)' : 'inset 0 1px 0 rgba(2,6,23,0.04)'
      }}>
        <div style={{ maxWidth: '620px' }}>
          <h1 style={{
            color: colors.text,
            fontSize: '56px',
            letterSpacing: '-0.02em',
            fontWeight: 900,
            margin: '0 0 18px 0',
            lineHeight: '1.05'
          }}>
            Welcome to Sonola
          </h1>
          <p style={{
            color: colors.subtext,
            fontSize: '18px',
            margin: '0 0 36px 0',
            lineHeight: 1.7
          }}>
            With Sonola, making stand-out marketing content is as easy as a few clicks. Let’s get started!
          </p>

          {/* Quote Box */}
          <div style={{
            backgroundColor: colors.cardBg,
            padding: '24px',
            borderRadius: '16px',
            marginBottom: '36px',
            border: `1px solid ${colors.cardBorder}`,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            boxShadow: isDark ? '0 10px 30px rgba(0,0,0,0.35)' : '0 12px 28px rgba(2,6,23,0.08)'
          }}>
            <p style={{
              color: isDark ? '#e6e8ee' : '#0f172a',
              fontSize: '16px',
              margin: '0 0 10px 0',
              lineHeight: 1.6
            }}>
              63% of marketers say creating engaging content consistently is their biggest challenge.
            </p>
            <p style={{
              color: isDark ? '#9aa0ab' : '#6b7280',
              fontSize: '12px',
              margin: 0
            }}>
              Content Marketing Institute, 2022
            </p>
          </div>

          {/* Progress + Next */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {[1,2,3,4,5,6,7,8].map((i) => (
                <div key={i} style={{
                  width: i === 4 ? '84px' : '14px',
                  height: '8px',
                  borderRadius: '999px',
                  background: i <= 3 ? 'linear-gradient(90deg, #7c3aed, #3b82f6)' : colors.progressInactive,
                  boxShadow: i <= 3 ? (isDark ? '0 2px 8px rgba(59,130,246,0.35)' : '0 2px 8px rgba(124,58,237,0.25)') : 'none',
                  transition: 'all 200ms ease'
                }} />
              ))}
            </div>

            <Link
              to="/dashboard"
              style={{
                background: colors.buttonGrad,
                color: '#ffffff',
                padding: '12px 26px',
                borderRadius: '12px',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: 700,
                boxShadow: `0 14px 30px ${isDark ? 'rgba(37,99,235,0.35)' : 'rgba(59,130,246,0.28)'}`,
                transition: 'all 150ms ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = colors.buttonGradHover;
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = colors.buttonGrad;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Next
            </Link>
          </div>
        </div>

        {/* Theme toggle */}
        <div style={{ position: 'absolute', top: 20, right: 20 }}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              background: colors.cardBg,
              color: colors.text,
              border: `1px solid ${colors.cardBorder}`,
              padding: '8px 14px',
              borderRadius: '999px',
              cursor: 'pointer',
              boxShadow: isDark ? '0 6px 16px rgba(0,0,0,0.35)' : '0 8px 18px rgba(2,6,23,0.08)'
            }}
          >
            {isDark ? '☀️ Light mode' : '🌙 Dark mode'}
          </button>
        </div>
      </div>

      {/* Right Visual Section */}
      <div style={{
        flex: 1,
        background: colors.rightGradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow blobs */}
        <div style={{
          position: 'absolute',
          inset: 0
        }}>
          <div style={{
            position: 'absolute',
            width: 320,
            height: 320,
            borderRadius: '50%',
            filter: 'blur(60px)',
            background: 'rgba(124,58,237,0.55)',
            top: '20%',
            left: '48%'
          }} />
          <div style={{
            position: 'absolute',
            width: 280,
            height: 280,
            borderRadius: '50%',
            filter: 'blur(70px)',
            background: 'rgba(59,130,246,0.55)',
            bottom: '18%',
            right: '18%'
          }} />
        </div>
        <img
          src={SonolaLogo}
          alt="Sonola"
          style={{
            width: '360px',
            height: 'auto',
            filter: 'drop-shadow(0 20px 46px rgba(0,0,0,0.35))'
          }}
        />
      </div>

      {/* Bottom Branding */}
      <div style={{
        position: 'fixed',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: isDark ? '#9aa0ab' : '#64748b',
        fontSize: 12
      }}>
        <img src={SonolaLogo} alt="Sonola" style={{ width: 16, height: 16 }} />
        <span>SONOLA</span>
      </div>
    </div>
  );
}

export default Welcome;


