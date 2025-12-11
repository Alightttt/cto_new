'use client';

import React, { useState } from 'react';
import { DecisionIntake, ApiResponse } from '@fullstack-monorepo/shared';
import { intakeStyles } from './styles';

interface DecisionIntakeFormProps {
  onSubmit: (data: Omit<DecisionIntake, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  isLoading?: boolean;
}

export function DecisionIntakeForm({ onSubmit, isLoading = false }: DecisionIntakeFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    emotionalState: '',
    alternative: '',
    feelings: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    'Career & Work',
    'Relationships',
    'Health & Wellness',
    'Finance & Money',
    'Education & Learning',
    'Personal Growth',
    'Family & Friends',
    'Living Situation',
    'Other'
  ];

  const emotionalStates = [
    'Confused',
    'Anxious',
    'Excited',
    'Overwhelmed',
    'Hopeful',
    'Frustrated',
    'Curious',
    'Worried',
    'Calm',
    'Uncertain'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    
    if (!formData.emotionalState.trim()) {
      newErrors.emotionalState = 'Emotional state is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <div style={intakeStyles.container}>
      <h1 style={{ 
        marginBottom: '2rem', 
        color: '#1f2937',
        fontSize: '2rem',
        fontWeight: '600',
        textAlign: 'center'
      }}>
        Start a Conversation with Future You
      </h1>
      
      <p style={{ 
        marginBottom: '2rem', 
        color: '#6b7280',
        fontSize: '1rem',
        textAlign: 'center',
        lineHeight: '1.6'
      }}>
        Share a decision you're facing, and I'll help you explore it from the perspective of your future self.
      </p>

      <form onSubmit={handleSubmit} style={intakeStyles.form}>
        {/* Title Field */}
        <div style={intakeStyles.field}>
          <label htmlFor="title" style={intakeStyles.label}>
            What's the decision you're facing? *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Should I change careers?"
            style={{
              ...intakeStyles.input,
              borderColor: errors.title ? '#ef4444' : undefined
            }}
            disabled={isLoading}
          />
          {errors.title && (
            <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>
              {errors.title}
            </span>
          )}
        </div>

        {/* Description Field */}
        <div style={intakeStyles.field}>
          <label htmlFor="description" style={intakeStyles.label}>
            Tell me more about this decision *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the situation, your thoughts, and what you're considering..."
            style={{
              ...intakeStyles.textarea,
              borderColor: errors.description ? '#ef4444' : undefined
            }}
            disabled={isLoading}
          />
          {errors.description && (
            <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>
              {errors.description}
            </span>
          )}
        </div>

        {/* Category Field */}
        <div style={intakeStyles.field}>
          <label htmlFor="category" style={intakeStyles.label}>
            What category does this fall into? *
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={{
              ...intakeStyles.select,
              borderColor: errors.category ? '#ef4444' : undefined
            }}
            disabled={isLoading}
          >
            <option value="">Select a category</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>
              {errors.category}
            </span>
          )}
        </div>

        {/* Emotional State Field */}
        <div style={intakeStyles.field}>
          <label htmlFor="emotionalState" style={intakeStyles.label}>
            How are you feeling about this decision? *
          </label>
          <select
            id="emotionalState"
            name="emotionalState"
            value={formData.emotionalState}
            onChange={handleChange}
            style={{
              ...intakeStyles.select,
              borderColor: errors.emotionalState ? '#ef4444' : undefined
            }}
            disabled={isLoading}
          >
            <option value="">Select your emotional state</option>
            {emotionalStates.map(state => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          {errors.emotionalState && (
            <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>
              {errors.emotionalState}
            </span>
          )}
        </div>

        {/* Alternative Field */}
        <div style={intakeStyles.field}>
          <label htmlFor="alternative" style={intakeStyles.label}>
            What alternatives are you considering?
          </label>
          <textarea
            id="alternative"
            name="alternative"
            value={formData.alternative}
            onChange={handleChange}
            placeholder="Describe the different options or paths you're thinking about..."
            style={intakeStyles.textarea}
            disabled={isLoading}
          />
        </div>

        {/* Feelings Field */}
        <div style={intakeStyles.field}>
          <label htmlFor="feelings" style={intakeStyles.label}>
            Any additional thoughts or concerns?
          </label>
          <textarea
            id="feelings"
            name="feelings"
            value={formData.feelings}
            onChange={handleChange}
            placeholder="Share any other thoughts, fears, hopes, or concerns about this decision..."
            style={intakeStyles.textarea}
            disabled={isLoading}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          style={intakeStyles.submitButton}
        >
          {isLoading ? 'Starting Chat...' : 'Start Chatting with Future You'}
        </button>
      </form>
    </div>
  );
}