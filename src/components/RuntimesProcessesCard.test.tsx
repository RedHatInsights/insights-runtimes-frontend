import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import RuntimesProcessesCard from './RuntimesProcessesCard';
import * as api from '../api/api';
import { RuntimesInventoryResponse } from '../api/interfaces';
import { emptyResponse, mockInstance } from '../utils/test-utils';

describe('Runtimes Processes Card', () => {
  it('should not display anything if there is no data', async () => {
    const fetchSpy = jest
      .spyOn(api, 'fetchJvmInstances')
      .mockResolvedValue(emptyResponse);
    render(<RuntimesProcessesCard hostname={'empty'} />);
    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith('empty');
    });
    expect(screen.queryByText('Application Services Processes')).toBeNull();
    expect(screen.queryByText('pf-v6-c-accordion')).toBeNull();
  });

  it('should not display anything if there is an error fetching data', async () => {
    console.error = jest.fn();
    const fetchSpy = jest
      .spyOn(api, 'fetchJvmInstances')
      .mockRejectedValue('error');
    render(<RuntimesProcessesCard hostname={'error'} />);
    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith('error');
    });
    expect(console.error).toHaveBeenCalledWith('error');
    expect(screen.queryByText('Application Services Processes')).toBeNull();
    expect(screen.queryByText('pf-v6-c-accordion')).toBeNull();
  });

  it('should not display anything if response data is not an array', async () => {
    const fetchSpy = jest.spyOn(api, 'fetchJvmInstances').mockResolvedValue({
      response: 'not an array',
    } as unknown as RuntimesInventoryResponse);
    render(<RuntimesProcessesCard hostname={'invalid'} />);
    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith('invalid');
    });
    expect(screen.queryByText('Application Services Processes')).toBeNull();
    expect(screen.queryByText('pf-v6-c-accordion')).toBeNull();
  });

  it('should display content if there is data', async () => {
    const fetchSpy = jest
      .spyOn(api, 'fetchJvmInstances')
      .mockResolvedValue({ response: [mockInstance] });
    render(<RuntimesProcessesCard hostname={'mockHostname'} />);
    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith('mockHostname');
    });
    expect(screen.queryByText('Application Services Processes')).toBeDefined();
    expect(screen.queryByText('pf-v6-c-accordion')).toBeDefined();
  });
});
