'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ResumeData, PersonalInfo, Education, Experience, Skill, Project } from '@/types/resume';
import axios from 'axios';

export default function AdminPage() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'personal' | 'education' | 'experience' | 'skills' | 'projects'>('personal');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get('/api/resume');
      setData(response.data);
    } catch (error) {
      console.error('获取数据失败:', error);
      alert('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      await axios.put('/api/resume', data);
      alert('保存成功！');
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败');
    } finally {
      setSaving(false);
    }
  };

  const updatePersonalInfo = (field: keyof PersonalInfo, value: string) => {
    if (!data) return;
    setData({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value
      }
    });
  };

  const addEducation = () => {
    if (!data) return;
    const newEdu: Education = {
      id: `edu${Date.now()}`,
      school: '',
      degree: '',
      major: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    setData({
      ...data,
      education: [...data.education, newEdu]
    });
  };

  const updateEducation = (id: string, field: keyof Education, value: string | string[]) => {
    if (!data) return;
    setData({
      ...data,
      education: data.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    });
  };

  const deleteEducation = (id: string) => {
    if (!data) return;
    if (confirm('确定要删除这条教育经历吗？')) {
      setData({
        ...data,
        education: data.education.filter(edu => edu.id !== id)
      });
    }
  };

  const addExperience = () => {
    if (!data) return;
    const newExp: Experience = {
      id: `exp${Date.now()}`,
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      achievements: []
    };
    setData({
      ...data,
      experience: [...data.experience, newExp]
    });
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | string[]) => {
    if (!data) return;
    setData({
      ...data,
      experience: data.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    });
  };

  const deleteExperience = (id: string) => {
    if (!data) return;
    if (confirm('确定要删除这条工作经历吗？')) {
      setData({
        ...data,
        experience: data.experience.filter(exp => exp.id !== id)
      });
    }
  };

  const addSkill = () => {
    if (!data) return;
    const newSkill: Skill = {
      id: `skill${Date.now()}`,
      name: '',
      level: 3,
      category: ''
    };
    setData({
      ...data,
      skills: [...data.skills, newSkill]
    });
  };

  const updateSkill = (id: string, field: keyof Skill, value: string | number) => {
    if (!data) return;
    setData({
      ...data,
      skills: data.skills.map(skill =>
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    });
  };

  const deleteSkill = (id: string) => {
    if (!data) return;
    if (confirm('确定要删除这项技能吗？')) {
      setData({
        ...data,
        skills: data.skills.filter(skill => skill.id !== id)
      });
    }
  };

  const addProject = () => {
    if (!data) return;
    const newProject: Project = {
      id: `proj${Date.now()}`,
      name: '',
      description: '',
      technologies: [],
      link: '',
      github: ''
    };
    setData({
      ...data,
      projects: [...data.projects, newProject]
    });
  };

  const updateProject = (id: string, field: keyof Project, value: string | string[]) => {
    if (!data) return;
    setData({
      ...data,
      projects: data.projects.map(proj =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    });
  };

  const deleteProject = (id: string) => {
    if (!data) return;
    if (confirm('确定要删除这个项目吗？')) {
      setData({
        ...data,
        projects: data.projects.filter(proj => proj.id !== id)
      });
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
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px' }}>后台管理</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link href="/" className="btn btn-secondary">
            返回首页
          </Link>
          <button onClick={handleSave} className="btn btn-primary" disabled={saving}>
            {saving ? '保存中...' : '保存所有更改'}
          </button>
        </div>
      </header>

      {/* 标签页 */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '2px solid #e0e0e0' }}>
        {(['personal', 'education', 'experience', 'skills', 'projects'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              borderBottom: activeTab === tab ? '2px solid #0070f3' : '2px solid transparent',
              color: activeTab === tab ? '#0070f3' : '#666',
              fontWeight: activeTab === tab ? '600' : '400'
            }}
          >
            {tab === 'personal' && '个人信息'}
            {tab === 'education' && '教育经历'}
            {tab === 'experience' && '工作经历'}
            {tab === 'skills' && '技能'}
            {tab === 'projects' && '项目'}
          </button>
        ))}
      </div>

      {/* 个人信息 */}
      {activeTab === 'personal' && (
        <div className="card">
          <h2 style={{ marginBottom: '20px' }}>个人信息</h2>
          <div className="form-group">
            <label>姓名</label>
            <input
              type="text"
              value={data.personalInfo.name}
              onChange={(e) => updatePersonalInfo('name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>职位</label>
            <input
              type="text"
              value={data.personalInfo.title}
              onChange={(e) => updatePersonalInfo('title', e.target.value)}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>邮箱</label>
              <input
                type="email"
                value={data.personalInfo.email}
                onChange={(e) => updatePersonalInfo('email', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>电话</label>
              <input
                type="text"
                value={data.personalInfo.phone}
                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label>地址</label>
            <input
              type="text"
              value={data.personalInfo.address}
              onChange={(e) => updatePersonalInfo('address', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>头像URL</label>
            <input
              type="text"
              value={data.personalInfo.avatar || ''}
              onChange={(e) => updatePersonalInfo('avatar', e.target.value)}
              placeholder="输入头像图片URL"
            />
          </div>
          <div className="form-group">
            <label>个人简介</label>
            <textarea
              rows={5}
              value={data.personalInfo.bio}
              onChange={(e) => updatePersonalInfo('bio', e.target.value)}
            />
          </div>
        </div>
      )}

      {/* 教育经历 */}
      {activeTab === 'education' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>教育经历</h2>
            <button onClick={addEducation} className="btn btn-primary">添加教育经历</button>
          </div>
          {data.education.map((edu) => (
            <div key={edu.id} style={{ border: '1px solid #e0e0e0', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h3>教育经历 #{data.education.indexOf(edu) + 1}</h3>
                <button onClick={() => deleteEducation(edu.id)} className="btn btn-danger">删除</button>
              </div>
              <div className="form-group">
                <label>学校</label>
                <input
                  type="text"
                  value={edu.school}
                  onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>学历</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                    placeholder="如：本科、硕士、博士"
                  />
                </div>
                <div className="form-group">
                  <label>专业</label>
                  <input
                    type="text"
                    value={edu.major}
                    onChange={(e) => updateEducation(edu.id, 'major', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>开始日期</label>
                  <input
                    type="text"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                    placeholder="如：2018-09"
                  />
                </div>
                <div className="form-group">
                  <label>结束日期</label>
                  <input
                    type="text"
                    value={edu.endDate}
                    onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                    placeholder="如：2022-06"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>描述</label>
                <textarea
                  rows={3}
                  value={edu.description || ''}
                  onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 工作经历 */}
      {activeTab === 'experience' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>工作经历</h2>
            <button onClick={addExperience} className="btn btn-primary">添加工作经历</button>
          </div>
          {data.experience.map((exp) => (
            <div key={exp.id} style={{ border: '1px solid #e0e0e0', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h3>工作经历 #{data.experience.indexOf(exp) + 1}</h3>
                <button onClick={() => deleteExperience(exp.id)} className="btn btn-danger">删除</button>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>公司</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>职位</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>开始日期</label>
                  <input
                    type="text"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                    placeholder="如：2022-07"
                  />
                </div>
                <div className="form-group">
                  <label>结束日期</label>
                  <input
                    type="text"
                    value={exp.endDate}
                    onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                    placeholder="如：至今"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>工作描述</label>
                <textarea
                  rows={4}
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>成就（每行一个）</label>
                <textarea
                  rows={4}
                  value={exp.achievements?.join('\n') || ''}
                  onChange={(e) => {
                    const achievements = e.target.value.split('\n').filter(line => line.trim());
                    updateExperience(exp.id, 'achievements', achievements);
                  }}
                  placeholder="每行输入一个成就"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 技能 */}
      {activeTab === 'skills' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>技能</h2>
            <button onClick={addSkill} className="btn btn-primary">添加技能</button>
          </div>
          {data.skills.map((skill) => (
            <div key={skill.id} style={{ border: '1px solid #e0e0e0', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h3>技能 #{data.skills.indexOf(skill) + 1}</h3>
                <button onClick={() => deleteSkill(skill.id)} className="btn btn-danger">删除</button>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>技能名称</label>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>分类</label>
                  <input
                    type="text"
                    value={skill.category}
                    onChange={(e) => updateSkill(skill.id, 'category', e.target.value)}
                    placeholder="如：编程语言、前端框架"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>熟练程度 (1-5)</label>
                <select
                  value={skill.level}
                  onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                >
                  <option value={1}>1 - 入门</option>
                  <option value={2}>2 - 初级</option>
                  <option value={3}>3 - 中级</option>
                  <option value={4}>4 - 高级</option>
                  <option value={5}>5 - 专家</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 项目 */}
      {activeTab === 'projects' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>项目经历</h2>
            <button onClick={addProject} className="btn btn-primary">添加项目</button>
          </div>
          {data.projects.map((proj) => (
            <div key={proj.id} style={{ border: '1px solid #e0e0e0', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h3>项目 #{data.projects.indexOf(proj) + 1}</h3>
                <button onClick={() => deleteProject(proj.id)} className="btn btn-danger">删除</button>
              </div>
              <div className="form-group">
                <label>项目名称</label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>项目描述</label>
                <textarea
                  rows={4}
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>技术栈（用逗号分隔）</label>
                <input
                  type="text"
                  value={proj.technologies.join(', ')}
                  onChange={(e) => {
                    const technologies = e.target.value.split(',').map(t => t.trim()).filter(t => t);
                    updateProject(proj.id, 'technologies', technologies);
                  }}
                  placeholder="如：React, TypeScript, Node.js"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>项目链接</label>
                  <input
                    type="text"
                    value={proj.link || ''}
                    onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                    placeholder="https://example.com"
                  />
                </div>
                <div className="form-group">
                  <label>GitHub链接</label>
                  <input
                    type="text"
                    value={proj.github || ''}
                    onChange={(e) => updateProject(proj.id, 'github', e.target.value)}
                    placeholder="https://github.com/username/repo"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

