import React from 'react';
import { Link } from 'react-router-dom';
import SonolaLogo from '../assets/sonola-logo.svg';
import { useTheme } from '../contexts/ThemeContext';

function Dashboard() {
  const { isDark, toggleTheme } = useTheme();

  const colors = isDark
    ? {
        bg: '#0f0f0f',
        sidebar: '#1a1a1a',
        header: '#1f1f1f',
        card: '#2a2a2a',
        cardBorder: 'rgba(255,255,255,0.1)',
        text: '#ffffff',
        textSecondary: '#a0a0a0',
        textMuted: '#666666',
        accent: '#8b5cf6',
        accentHover: '#7c3aed',
        blue: '#3b82f6',
        green: '#10b981',
        orange: '#f59e0b',
        purple: '#8b5cf6',
        shadow: 'rgba(0,0,0,0.3)'
      }
    : {
        bg: '#f8fafc',
        sidebar: '#ffffff',
        header: '#ffffff',
        card: '#ffffff',
        cardBorder: 'rgba(0,0,0,0.1)',
        text: '#1f2937',
        textSecondary: '#6b7280',
        textMuted: '#9ca3af',
        accent: '#8b5cf6',
        accentHover: '#7c3aed',
        blue: '#3b82f6',
        green: '#10b981',
        orange: '#f59e0b',
        purple: '#8b5cf6',
        shadow: 'rgba(0,0,0,0.1)'
      };

  const sidebarItems = [
    { icon: '🏠', label: 'Home', active: true },
    { icon: '📁', label: 'Projects', active: false },
    { icon: '📋', label: 'Templates', active: false },
    { icon: '☁️', label: 'Uploads', active: false },
    { icon: '⋯', label: 'More', active: false }
  ];

  const forYouTemplates = [
    {
      title: 'Web Pages',
      description: 'Good products deserves good websites.',
      thumbnail: '🌐'
    },
    {
      title: 'Presentations',
      description: 'Easily edit our animated templates.',
      thumbnail: '📊'
    },
    {
      title: 'Social Media',
      description: 'Everything you need for socials.',
      thumbnail: '📱'
    },
    {
      title: 'Sales Pitch',
      description: 'Turn your dreams into reality.',
      thumbnail: '💼'
    }
  ];

  const recentItems = [
    {
      title: 'Document',
      author: 'Mark',
      date: 'May 14, 2025',
      type: '📄',
      status: null
    },
    {
      title: 'Web Pages',
      author: 'Mark',
      date: 'May 14, 2025',
      type: '🌐',
      status: 'Updating...'
    },
    {
      title: '60 Second Cut',
      author: 'Caroline',
      date: 'May 14, 2025',
      type: '🎬',
      status: null
    },
    {
      title: 'Web Pages',
      author: 'Mark',
      date: 'May 14, 2025',
      type: '🌐',
      status: 'Needs Review'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.bg,
      display: 'flex',
      fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial'
    }}>
      {/* Sidebar */}
      <div style={{
        width: '80px',
        backgroundColor: colors.sidebar,
        borderRight: `1px solid ${colors.cardBorder}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        gap: '30px'
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '20px' }}>
          <img src={SonolaLogo} alt="Sonola" style={{ width: '32px', height: '32px' }} />
        </div>

        {/* Navigation Items */}
        {sidebarItems.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            padding: '12px',
            borderRadius: '12px',
            backgroundColor: item.active ? colors.accent : 'transparent',
            color: item.active ? '#ffffff' : colors.textSecondary,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            minWidth: '60px'
          }}>
            <span style={{ fontSize: '20px' }}>{item.icon}</span>
            <span style={{ fontSize: '10px', fontWeight: '500' }}>{item.label}</span>
          </div>
        ))}

        {/* Bottom Icons */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', cursor: 'pointer' }}>
            ⚙️
          </div>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: colors.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', cursor: 'pointer' }}>
            ?
          </div>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', cursor: 'pointer' }}>
            👤
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{
          height: '80px',
          backgroundColor: colors.header,
          borderBottom: `1px solid ${colors.cardBorder}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 30px',
          gap: '30px'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={SonolaLogo} alt="Sonola" style={{ width: '24px', height: '24px' }} />
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text }}>SONOLA</span>
          </div>

          {/* Search */}
          <div style={{
            flex: 1,
            maxWidth: '500px',
            position: 'relative'
          }}>
            <input
              type="text"
              placeholder="Search projects and experiences"
              style={{
                width: '100%',
                padding: '12px 16px 12px 40px',
                backgroundColor: isDark ? '#2a2a2a' : '#f3f4f6',
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: '12px',
                color: colors.text,
                fontSize: '14px',
                outline: 'none'
              }}
            />
            <span style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: colors.textMuted
            }}>🔍</span>
          </div>

          {/* Theme Toggle & Try Pro */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={toggleTheme}
              style={{
                padding: '8px 12px',
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: '8px',
                color: colors.text,
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button style={{
              padding: '10px 16px',
              backgroundColor: colors.card,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: '8px',
              color: colors.text,
              cursor: 'pointer',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              ⭐ Try Pro
            </button>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: colors.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer'
            }}>
              👤
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '30px', overflowY: 'auto' }}>
          {/* Getting Started Section */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: '20px',
            marginBottom: '40px'
          }}>
            {/* Main Getting Started Card */}
            <div style={{
              gridRow: '1 / 3',
              backgroundColor: colors.card,
              borderRadius: '16px',
              padding: '40px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: `0 4px 20px ${colors.shadow}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              background: isDark 
                ? 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
                : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
            }}>
              <h2 style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0 0 16px 0'
              }}>
                Getting started in Sonola
              </h2>
              <p style={{
                fontSize: '16px',
                color: colors.textSecondary,
                margin: '0 0 30px 0',
                lineHeight: '1.5'
              }}>
                Create intriguing marketing contents with ease!
              </p>
              <button style={{
                backgroundColor: colors.accent,
                color: '#ffffff',
                padding: '14px 24px',
                borderRadius: '12px',
                border: 'none',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                alignSelf: 'flex-start'
              }}>
                ➕ Start creating now
              </button>
            </div>

            {/* Stats Card */}
            <div style={{
              backgroundColor: colors.card,
              borderRadius: '16px',
              padding: '24px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: `0 4px 20px ${colors.shadow}`
            }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0 0 8px 0'
              }}>
                Increase Customer Retention by 85%
              </h3>
              <p style={{
                fontSize: '14px',
                color: colors.textSecondary,
                margin: '0 0 20px 0'
              }}>
                AI Summarised Reports
              </p>
              <div style={{
                height: '60px',
                background: `linear-gradient(45deg, ${colors.blue} 0%, ${colors.purple} 100%)`,
                borderRadius: '8px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  right: '0',
                  height: '20px',
                  background: `linear-gradient(90deg, ${colors.blue} 0%, ${colors.purple} 100%)`,
                  borderRadius: '0 0 8px 8px'
                }} />
              </div>
            </div>

            {/* Emma Owens Card */}
            <div style={{
              backgroundColor: colors.card,
              borderRadius: '16px',
              padding: '24px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: `0 4px 20px ${colors.shadow}`,
              textAlign: 'center'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: colors.accent,
                margin: '0 auto 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px'
              }}>
                👩‍💼
              </div>
              <h4 style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0 0 4px 0'
              }}>
                Emma Owens
              </h4>
              <p style={{
                fontSize: '14px',
                color: colors.textSecondary,
                margin: '0'
              }}>
                Lead Project Director
              </p>
            </div>

            {/* Schedule Posts Card */}
            <div style={{
              backgroundColor: colors.card,
              borderRadius: '16px',
              padding: '24px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: `0 4px 20px ${colors.shadow}`
            }}>
              <h4 style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0 0 8px 0'
              }}>
                Schedule Posts
              </h4>
              <p style={{
                fontSize: '14px',
                color: colors.textSecondary,
                margin: '0 0 20px 0'
              }}>
                Advanced Content Calendar
              </p>
              <div style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: colors.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#ffffff'
                }}>
                  📅
                </div>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: colors.blue,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#ffffff'
                }}>
                  👤
                </div>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: colors.green,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#ffffff'
                }}>
                  👤
                </div>
              </div>
            </div>

            {/* Collaborate Card */}
            <div style={{
              backgroundColor: colors.card,
              borderRadius: '16px',
              padding: '24px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: `0 4px 20px ${colors.shadow}`
            }}>
              <h4 style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0 0 8px 0'
              }}>
                Collaborate
              </h4>
              <p style={{
                fontSize: '14px',
                color: colors.textSecondary,
                margin: '0 0 20px 0'
              }}>
                Invite people
              </p>
              <div style={{
                display: 'flex',
                gap: '-8px'
              }}>
                {[colors.accent, colors.blue, colors.green].map((color, index) => (
                  <div key={index} style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    color: '#ffffff',
                    marginLeft: index > 0 ? '-8px' : '0',
                    border: `2px solid ${colors.card}`
                  }}>
                    👤
                  </div>
                ))}
              </div>
            </div>

            {/* Integrations Card */}
            <div style={{
              backgroundColor: colors.card,
              borderRadius: '16px',
              padding: '24px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: `0 4px 20px ${colors.shadow}`
            }}>
              <h4 style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0 0 8px 0'
              }}>
                Integrations
              </h4>
              <p style={{
                fontSize: '14px',
                color: colors.textSecondary,
                margin: '0 0 20px 0'
              }}>
                Connect with your favourite apps
              </p>
              <div style={{
                display: 'flex',
                gap: '8px'
              }}>
                {[colors.blue, colors.green, colors.orange, colors.purple].map((color, index) => (
                  <div key={index} style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px'
                  }}>
                    {['📘', '📗', '📙', '📕'][index]}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* For You Section */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                ⭐ For you
              </h3>
              <Link to="/templates" style={{
                color: colors.textSecondary,
                textDecoration: 'none',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                View all templates →
              </Link>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px'
            }}>
              {forYouTemplates.map((template, index) => (
                <div key={index} style={{
                  backgroundColor: colors.card,
                  borderRadius: '16px',
                  padding: '24px',
                  border: `1px solid ${colors.cardBorder}`,
                  boxShadow: `0 4px 20px ${colors.shadow}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}>
                  <div style={{
                    fontSize: '48px',
                    marginBottom: '16px',
                    textAlign: 'center'
                  }}>
                    {template.thumbnail}
                  </div>
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: 'bold',
                    color: colors.text,
                    margin: '0 0 8px 0'
                  }}>
                    {template.title}
                  </h4>
                  <p style={{
                    fontSize: '14px',
                    color: colors.textSecondary,
                    margin: '0',
                    lineHeight: '1.4'
                  }}>
                    {template.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recents Section */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: colors.text,
                margin: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                🕒 Recents
              </h3>
              <Link to="/projects" style={{
                color: colors.textSecondary,
                textDecoration: 'none',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                See in projects →
              </Link>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px'
            }}>
              {recentItems.map((item, index) => (
                <div key={index} style={{
                  backgroundColor: colors.card,
                  borderRadius: '16px',
                  padding: '24px',
                  border: `1px solid ${colors.cardBorder}`,
                  boxShadow: `0 4px 20px ${colors.shadow}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}>
                  {item.status && (
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      backgroundColor: item.status === 'Updating...' ? colors.green : colors.orange,
                      color: '#ffffff',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '10px',
                      fontWeight: '500'
                    }}>
                      {item.status}
                    </div>
                  )}
                  
                  <div style={{
                    fontSize: '48px',
                    marginBottom: '16px',
                    textAlign: 'center'
                  }}>
                    {item.type}
                  </div>
                  
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: 'bold',
                    color: colors.text,
                    margin: '0 0 8px 0'
                  }}>
                    {item.title}
                  </h4>
                  
                  <p style={{
                    fontSize: '14px',
                    color: colors.textSecondary,
                    margin: '0'
                  }}>
                    {item.author} · {item.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;


