import { beforeEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import api from '@/services/api';
import { mockGraphNodes } from '../mocks/mockData';

vi.mock('axios');
const mockedAxios = vi.mocked(axios, true);

describe('API Service', () => {
  beforeEach(() => {
    mockedAxios.get.mockReset();
  });

  it('fetches graph data successfully', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: mockGraphNodes });

    const result = await api.getGraphData();

    expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3000/api/graph');
    expect(result).toEqual(mockGraphNodes);
  });
});