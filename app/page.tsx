'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ResumeData } from '@/types/resume';
import axios from 'axios';

export default function Home() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get('/api/resume');
      setData(response.data);
    } catch (error) {
      console.error('获取数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
        <p>加载中...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
        <p>数据加载失败</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ textAlign: 'right', marginBottom: '20px' }}>
        <Link href="/admin" style={{ color: '#0070f3', textDecoration: 'none' }}>
          后台管理 →
        </Link>
      </header>

      {/* 个人信息 */}
      <div className="card" style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#333' }}>
          {data.personalInfo.name}
        </h1>
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '20px' }}>
          {data.personalInfo.title}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <span>📧 {data.personalInfo.email}</span>
          <span>📱 {data.personalInfo.phone}</span>
          <span>📍 {data.personalInfo.address}</span>
        </div>
        {data.personalInfo.bio && (
          <p style={{ marginTop: '20px', color: '#555', maxWidth: '800px', margin: '20px auto 0' }}>
            {data.personalInfo.bio}
          </p>
        )}
      </div>

      {/* 教育经历 */}
      {data.education.length > 0 && (
        <div className="card">
          <h2 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '2px solid #0070f3', paddingBottom: '10px' }}>
            教育经历
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '20px', paddingLeft: '20px', borderLeft: '3px solid #0070f3' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>{edu.school}</h3>
              <p style={{ color: '#666', marginBottom: '5px' }}>
                {edu.degree} · {edu.major}
              </p>
              <p style={{ color: '#999', fontSize: '14px' }}>
                {edu.startDate} - {edu.endDate}
              </p>
              {edu.description && (
                <p style={{ marginTop: '10px', color: '#555' }}>{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 工作经历 */}
      {data.experience.length > 0 && (
        <div className="card">
          <h2 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '2px solid #0070f3', paddingBottom: '10px' }}>
            工作经历
          </h2>
          {data.experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '20px', paddingLeft: '20px', borderLeft: '3px solid #0070f3' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>{exp.position}</h3>
              <p style={{ color: '#666', marginBottom: '5px' }}>{exp.company}</p>
              <p style={{ color: '#999', fontSize: '14px', marginBottom: '10px' }}>
                {exp.startDate} - {exp.endDate}
              </p>
              <p style={{ color: '#555', marginBottom: '10px' }}>{exp.description}</p>
              {exp.achievements && exp.achievements.length > 0 && (
                <ul style={{ paddingLeft: '20px', color: '#555' }}>
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} style={{ marginBottom: '5px' }}>{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 技能 */}
      {data.skills.length > 0 && (
        <div className="card">
          <h2 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '2px solid #0070f3', paddingBottom: '10px' }}>
            技能
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
            {data.skills.map((skill) => (
              <div key={skill.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontWeight: '500' }}>{skill.name}</span>
                  <span style={{ color: '#666', fontSize: '14px' }}>{skill.category}</span>
                </div>
                <div style={{ height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${(skill.level / 5) * 100}%`,
                      backgroundColor: '#0070f3',
                      transition: 'width 0.3s'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 项目 */}
      {data.projects.length > 0 && (
        <div className="card">
          <h2 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '2px solid #0070f3', paddingBottom: '10px' }}>
            项目经历
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {data.projects.map((project) => (
              <div key={project.id} style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>{project.name}</h3>
                <p style={{ color: '#555', marginBottom: '15px', fontSize: '14px' }}>
                  {project.description}
                </p>
                <div style={{ marginBottom: '15px' }}>
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: 'inline-block',
                        padding: '4px 8px',
                        marginRight: '8px',
                        marginBottom: '8px',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '4px',
                        fontSize: '12px'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#0070f3', textDecoration: 'none', fontSize: '14px' }}
                    >
                      查看项目 →
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#0070f3', textDecoration: 'none', fontSize: '14px' }}
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <footer style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
        <p>© 2024 {data.personalInfo.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

