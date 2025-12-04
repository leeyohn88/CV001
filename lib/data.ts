import fs from 'fs';
import path from 'path';
import { ResumeData } from '@/types/resume';

const dataDir = path.join(process.cwd(), 'data');
const dataFilePath = path.join(dataDir, 'resume.json');

// 确保数据目录存在
function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

export function getResumeData(): ResumeData {
  try {
    ensureDataDir();
    if (!fs.existsSync(dataFilePath)) {
      // 如果文件不存在，创建默认数据
      const defaultData: ResumeData = {
        personalInfo: {
          name: '李月恩',
          title: '',
          email: '',
          phone: '',
          address: '',
          bio: ''
        },
        education: [],
        experience: [],
        skills: [],
        projects: []
      };
      saveResumeData(defaultData);
      return defaultData;
    }
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error('Error reading resume data:', error);
    return {
      personalInfo: {
        name: '李月恩',
        title: '',
        email: '',
        phone: '',
        address: '',
        bio: ''
      },
      education: [],
      experience: [],
      skills: [],
      projects: []
    };
  }
}

export function saveResumeData(data: ResumeData): void {
  try {
    ensureDataDir();
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error saving resume data:', error);
    throw new Error('保存数据失败');
  }
}

