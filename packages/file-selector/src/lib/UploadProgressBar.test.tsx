import { render, screen } from '@testing-library/react';
import Upload from '@availity/upload-core';

import { UploadProgressBar } from './UploadProgressBar';

describe('UploadProgressBar', () => {
  test('should render successfully', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: '',
      file: {
        name: 'test',
      },
      percentage: 50,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('50%')).toBeTruthy();
  });

  test('should show error message', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'error message',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('error message')).toBeTruthy();
  });

  test('should intercept file extension error message', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: '.txt is application&#x2f;pdf but has an extension for text&#x2f;plain',
      file: {
        name: 'test',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('File format does not match file extension.')).toBeTruthy();
  });

  test('should allow passwords for encrypted files', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'error message',
      file: {
        name: 'test',
      },
      status: 'encrypted',
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('error message')).toBeTruthy();
    expect(screen.getByText('Enter Password')).toBeTruthy();
  });

  test('should preserve "Incorrect password" message from upload-core', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'Incorrect password',
      file: {
        name: 'encrypted-file.pdf',
      },
      status: 'encrypted',
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('Incorrect password')).toBeTruthy();
  });

  test('should preserve "Encrypted files require a password" message from upload-core', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'Encrypted files require a password',
      file: {
        name: 'encrypted-file.pdf',
      },
      status: 'encrypted',
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('Encrypted files require a password')).toBeTruthy();
  });

  test('should preserve "Maximum password attempts reached" message from upload-core', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'Maximum password attempts reached',
      file: {
        name: 'encrypted-file.pdf',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('Maximum password attempts reached')).toBeTruthy();
  });

  test('should transform tus error to friendly message', () => {
    const mockUpload: unknown = {
      onProgress: [],
      onError: [],
      onSuccess: [],
      errorMessage: 'tus: failed to upload chunk at offset 0',
      file: {
        name: 'test.pdf',
      },
      percentage: 0,
    };

    render(<UploadProgressBar upload={mockUpload as Upload} />);

    expect(screen.getByText('Oops! There was an issue trying to upload your attachment.')).toBeTruthy();
  });
});
