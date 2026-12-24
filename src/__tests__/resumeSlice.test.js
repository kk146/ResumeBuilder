import { describe, expect, it } from 'vitest';
import resumeReducer, {
  resetResumeData,
  selectTemplate,
  setActiveTab,
  updateEducation,
  updateKeySkills,
  updatePersonalInfo,
  updateWorkExperiences,
} from '../redux/resumeSlice';

describe('resumeSlice reducer', () => {
  it('loads 4 predefined templates and dummyData in initial state', () => {
    const state = resumeReducer(undefined, { type: 'unknown' });
    expect(state.templates).toHaveLength(4);
    expect(state.dummyData.personalInfo.firstName).toBe('Aarav');
    expect(state.selectedTemplateId).toBe(1);
    expect(state.activeTab).toBe(0);
  });

  it('selects a template and resets activeTab to 0', () => {
    const prev = resumeReducer(undefined, setActiveTab(3));
    const next = resumeReducer(prev, selectTemplate(3));
    expect(next.selectedTemplateId).toBe(3);
    expect(next.activeTab).toBe(0);
  });

  it('updates personal info, work experience, education, and key skills', () => {
    let state = resumeReducer(
      undefined,
      updatePersonalInfo({ firstName: 'Priya', lastName: 'Nair', email: 'priya@example.com' })
    );
    state = resumeReducer(
      state,
      updateWorkExperiences([
        { id: 1, jobTitle: 'Engineer', organizationName: 'Acme', startYear: '2022', endYear: '2025' },
      ])
    );
    state = resumeReducer(
      state,
      updateEducation({ type: 'Graduation', university: 'IIT', degree: 'B.Tech', startYear: '2018', endYear: '2022' })
    );
    state = resumeReducer(state, updateKeySkills(['React', 'Redux', 'MUI']));

    expect(state.personalInfo.firstName).toBe('Priya');
    expect(state.workExperiences[0].jobTitle).toBe('Engineer');
    expect(state.education.degree).toBe('B.Tech');
    expect(state.keySkills).toEqual(['React', 'Redux', 'MUI']);

    const reset = resumeReducer(state, resetResumeData());
    expect(reset.personalInfo.firstName).toBe('');
    expect(reset.activeTab).toBe(0);
  });
});
