import { createSlice } from '@reduxjs/toolkit';
import { dummyResumeData, templatesList } from '../data/Data';

const initialState = {
  templates: templatesList,
  dummyData: dummyResumeData,
  selectedTemplateId: 1,
  activeTab: 0,
  personalInfo: {
    profileImg: '',
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    objective: '',
  },
  workExperiences: [
    {
      id: 1,
      jobTitle: '',
      organizationName: '',
      startYear: '',
      endYear: '',
    },
  ],
  education: {
    type: 'Graduation',
    university: '',
    degree: '',
    startYear: '',
    endYear: '',
  },
  keySkills: ['', '', '', ''],
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    selectTemplate: (state, action) => {
      state.selectedTemplateId = action.payload;
      state.activeTab = 0;
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    updatePersonalInfo: (state, action) => {
      state.personalInfo = { ...state.personalInfo, ...action.payload };
    },
    updateWorkExperiences: (state, action) => {
      state.workExperiences = action.payload;
    },
    updateEducation: (state, action) => {
      state.education = { ...state.education, ...action.payload };
    },
    updateKeySkills: (state, action) => {
      state.keySkills = action.payload;
    },
    resetResumeData: (state) => {
      state.personalInfo = initialState.personalInfo;
      state.workExperiences = initialState.workExperiences;
      state.education = initialState.education;
      state.keySkills = initialState.keySkills;
      state.activeTab = 0;
    },
  },
});

export const {
  selectTemplate,
  setActiveTab,
  updatePersonalInfo,
  updateWorkExperiences,
  updateEducation,
  updateKeySkills,
  resetResumeData,
} = resumeSlice.actions;

export default resumeSlice.reducer;
