import axios from 'axios';

// const API_BASE_URL = 'http://localhost:3001/api';

const instance = axios.create({
  baseURL: "http://localhost:3001/api/"
})

// instance.interceptors.request.use((config) => {
//   return config;
// }, (error) => {
//   console.log(error);
//   return Promise.reject(error);
// })

instance.interceptors.response.use(async(response) => {
  await new Promise(res=>setTimeout(res,1000))
  return response
}, (error) => {
  return Promise.reject(error);
})

export const api = {
  // Department APIs
  getDepartments: () => instance.get(`departments`),
  getDepartment: (id) => instance.get(`departments/${id}`),
  createDepartment: (data) => instance.post(`departments`, data),
  updateDepartment: (id, data) => instance.put(`departments/${id}`, data),
  deleteDepartment: (id) => instance.delete(`departments/${id}`),

  // Employee APIs
  getEmployees: () => instance.get(`employees`),
  getEmployee: (id) => instance.get(`employees/${id}`),
  createEmployee: (data) => instance.post(`employees`, data),
  updateEmployee: (id, data) => instance.put(`employees/${id}`, data),
  deleteEmployee: (id) => instance.delete(`employees/${id}`),

  // Combined APIs
  getDepartmentEmployees: (departmentId) =>
    instance.get(`departments/${departmentId}/employees`),
  getDashboardStats: () => instance.get(`dashboard/stats`)
};