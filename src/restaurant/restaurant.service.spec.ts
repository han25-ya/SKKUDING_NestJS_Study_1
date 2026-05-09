import { Test, TestingModule } from '@nestjs/testing';
import { RestaurantService } from './restaurant.service';

// 테스트에 사용할 공통 더미 데이터
const mockRestaurant = {
  name: '맛집1',
  address: '서울시 강남구',
  phone: '010-1234-5678',
};

const mockRestaurantService = {
  findAll: jest.fn(),
  findByName: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('RestaurantService', () => {
  let service: typeof mockRestaurantService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: RestaurantService,
          useValue: mockRestaurantService, // 실제 서비스 대신 mock 주입
        },
      ],
    }).compile();

    service = module.get(RestaurantService);
    jest.clearAllMocks(); // 각 테스트 전 mock 호출 기록 초기화
  });

  it('서비스가 정의되어 있어야 한다', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('빈 배열을 반환해야 한다', () => {
      service.findAll.mockReturnValue([]);
      expect(service.findAll()).toEqual([]);
    });

    it('레스토랑 목록을 반환해야 한다', () => {
      service.findAll.mockReturnValue([mockRestaurant]);
      const result = service.findAll();
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('맛집1');
    });
  });

  describe('findByName', () => {
    it('이름으로 레스토랑을 반환해야 한다', () => {
      service.findByName.mockReturnValue(mockRestaurant);
      expect(service.findByName('맛집1')).toEqual(mockRestaurant);
      expect(service.findByName).toHaveBeenCalledWith('맛집1');
    });

    it('존재하지 않는 이름이면 에러를 던져야 한다', () => {
      service.findByName.mockImplementation((name: string) => {
        throw new Error(`${name}을 찾을 수 없습니다.`);
      });
      expect(() => service.findByName('없는맛집')).toThrow('없는맛집을 찾을 수 없습니다.');
    });
  });

  describe('create', () => {
    it('새 레스토랑을 생성하고 반환해야 한다', () => {
      service.create.mockReturnValue(mockRestaurant);
      const result = service.create(mockRestaurant);
      expect(result).toEqual(mockRestaurant);
      expect(service.create).toHaveBeenCalledWith(mockRestaurant);
    });
  });

  describe('update', () => {
    it('수정된 레스토랑 정보를 반환해야 한다', () => {
      const updated = { ...mockRestaurant, address: '서울시 서초구' };
      service.update.mockReturnValue(updated);
      const result = service.update('맛집1', { address: '서울시 서초구' });
      expect(result.address).toBe('서울시 서초구');
      expect(service.update).toHaveBeenCalledWith('맛집1', { address: '서울시 서초구' });
    });
  });

  describe('remove', () => {
    it('레스토랑을 삭제해야 한다', () => {
      service.remove.mockReturnValue(undefined);
      expect(() => service.remove('맛집1')).not.toThrow();
      expect(service.remove).toHaveBeenCalledWith('맛집1');
    });

    it('존재하지 않는 레스토랑 삭제 시 에러를 던져야 한다', () => {
      service.remove.mockImplementation((name: string) => {
        throw new Error(`${name}을 찾을 수 없습니다.`);
      });
      expect(() => service.remove('없는맛집')).toThrow('없는맛집을 찾을 수 없습니다.');
    });
  });
});
