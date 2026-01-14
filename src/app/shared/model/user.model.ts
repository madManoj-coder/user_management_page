export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  status: StatusType;
  role: RoleType;
  company: {
    name: string;
  };
  address: {
    city: string;
  };
}

export type StatusType = 'All' | 'Active' | 'In-Active';
export type FilterType = 'All' | StatusType;
export type RoleType = 'Admin' | 'Staff' | 'Student';
