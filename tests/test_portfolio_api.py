"""
Portfolio API Backend Tests
Tests all CRUD operations for the portfolio website backend
- Auth: login, change password
- Portfolio: get all data, update personal info
- Skills: CRUD operations
- Experience: CRUD operations
- Projects: CRUD operations
- Services: CRUD operations
- Education: CRUD operations
"""

import pytest
import requests
import os
import time

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthCheck:
    """Health check endpoint tests"""
    
    def test_health_endpoint(self):
        """Test /api/health returns 200"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data.get('status') == 'ok'


class TestAuth:
    """Authentication endpoint tests"""
    
    def test_login_success(self):
        """Test login with valid credentials grk/admin123"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "grk",
            "password": "admin123"
        })
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert 'message' in data
    
    def test_login_invalid_credentials(self):
        """Test login with invalid credentials"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "wrong",
            "password": "wrongpass"
        })
        assert response.status_code == 401
    
    def test_login_missing_fields(self):
        """Test login with missing fields"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "username": "grk"
        })
        assert response.status_code == 422  # Validation error


class TestPortfolio:
    """Portfolio data endpoint tests"""
    
    def test_get_portfolio(self):
        """Test GET /api/portfolio returns all portfolio data"""
        response = requests.get(f"{BASE_URL}/api/portfolio")
        assert response.status_code == 200
        data = response.json()
        
        # Verify structure
        assert 'personalInfo' in data
        assert 'skills' in data
        assert 'experience' in data
        assert 'projects' in data
        assert 'services' in data
        assert 'education' in data
        assert 'stats' in data
        
        # Verify personal info has expected fields
        personal_info = data['personalInfo']
        assert 'name' in personal_info
        assert 'email' in personal_info
    
    def test_update_personal_info(self):
        """Test PUT /api/portfolio/personal-info"""
        update_data = {
            "name": "Test Name Update",
            "tagline": "Test Tagline"
        }
        response = requests.put(f"{BASE_URL}/api/portfolio/personal-info", json=update_data)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert 'data' in data
        
        # Verify update persisted
        get_response = requests.get(f"{BASE_URL}/api/portfolio")
        assert get_response.status_code == 200
        portfolio = get_response.json()
        assert portfolio['personalInfo']['name'] == "Test Name Update"
        
        # Restore original
        restore_data = {
            "name": "Rohith Gantedi",
            "tagline": "Full Stack Developer"
        }
        requests.put(f"{BASE_URL}/api/portfolio/personal-info", json=restore_data)


class TestSkillsCRUD:
    """Skills CRUD operations tests"""
    
    def test_get_skills(self):
        """Test GET /api/portfolio/skills"""
        response = requests.get(f"{BASE_URL}/api/portfolio/skills")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if len(data) > 0:
            assert 'name' in data[0]
            assert 'level' in data[0]
            assert 'category' in data[0]
    
    def test_create_skill(self):
        """Test POST /api/portfolio/skills"""
        new_skill = {
            "name": "TEST_Python",
            "level": 85,
            "category": "backend"
        }
        response = requests.post(f"{BASE_URL}/api/portfolio/skills", json=new_skill)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert data['data']['name'] == "TEST_Python"
        assert data['data']['level'] == 85
        
        # Verify persistence
        get_response = requests.get(f"{BASE_URL}/api/portfolio/skills")
        skills = get_response.json()
        skill_names = [s['name'] for s in skills]
        assert "TEST_Python" in skill_names
    
    def test_update_skill(self):
        """Test PUT /api/portfolio/skills/{name}"""
        # First create a skill to update
        new_skill = {
            "name": "TEST_UpdateSkill",
            "level": 50,
            "category": "frontend"
        }
        requests.post(f"{BASE_URL}/api/portfolio/skills", json=new_skill)
        
        # Update the skill
        update_data = {
            "name": "TEST_UpdateSkill",
            "level": 75,
            "category": "backend"
        }
        response = requests.put(f"{BASE_URL}/api/portfolio/skills/TEST_UpdateSkill", json=update_data)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert data['data']['level'] == 75
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/skills/TEST_UpdateSkill")
    
    def test_delete_skill(self):
        """Test DELETE /api/portfolio/skills/{name}"""
        # First create a skill to delete
        new_skill = {
            "name": "TEST_DeleteSkill",
            "level": 60,
            "category": "tools"
        }
        requests.post(f"{BASE_URL}/api/portfolio/skills", json=new_skill)
        
        # Delete the skill
        response = requests.delete(f"{BASE_URL}/api/portfolio/skills/TEST_DeleteSkill")
        assert response.status_code == 200
        
        # Verify deletion
        get_response = requests.get(f"{BASE_URL}/api/portfolio/skills")
        skills = get_response.json()
        skill_names = [s['name'] for s in skills]
        assert "TEST_DeleteSkill" not in skill_names
    
    def test_cleanup_test_skills(self):
        """Cleanup any remaining TEST_ skills"""
        requests.delete(f"{BASE_URL}/api/portfolio/skills/TEST_Python")


class TestExperienceCRUD:
    """Experience CRUD operations tests"""
    
    def test_get_experience(self):
        """Test GET /api/portfolio/experience"""
        response = requests.get(f"{BASE_URL}/api/portfolio/experience")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if len(data) > 0:
            assert 'title' in data[0]
            assert 'company' in data[0]
            assert 'period' in data[0]
    
    def test_create_experience(self):
        """Test POST /api/portfolio/experience"""
        new_exp = {
            "title": "TEST_Software Engineer",
            "company": "TEST_Company",
            "location": "Remote",
            "period": "2024 - Present",
            "description": "Test description",
            "responsibilities": ["Task 1", "Task 2"]
        }
        response = requests.post(f"{BASE_URL}/api/portfolio/experience", json=new_exp)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert data['data']['title'] == "TEST_Software Engineer"
        
        # Store ID for cleanup
        exp_id = data['data']['id']
        
        # Verify persistence
        get_response = requests.get(f"{BASE_URL}/api/portfolio/experience")
        experiences = get_response.json()
        exp_titles = [e['title'] for e in experiences]
        assert "TEST_Software Engineer" in exp_titles
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/experience/{exp_id}")
    
    def test_update_experience(self):
        """Test PUT /api/portfolio/experience/{id}"""
        # Create experience
        new_exp = {
            "title": "TEST_Update Exp",
            "company": "TEST_Company",
            "period": "2024",
            "description": "Original"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/experience", json=new_exp)
        exp_id = create_response.json()['data']['id']
        
        # Update
        update_data = {
            "title": "TEST_Update Exp",
            "company": "TEST_Updated Company",
            "period": "2024",
            "description": "Updated description"
        }
        response = requests.put(f"{BASE_URL}/api/portfolio/experience/{exp_id}", json=update_data)
        assert response.status_code == 200
        assert response.json()['data']['company'] == "TEST_Updated Company"
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/experience/{exp_id}")
    
    def test_delete_experience(self):
        """Test DELETE /api/portfolio/experience/{id}"""
        # Create experience
        new_exp = {
            "title": "TEST_Delete Exp",
            "company": "TEST_Company",
            "period": "2024",
            "description": "To be deleted"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/experience", json=new_exp)
        exp_id = create_response.json()['data']['id']
        
        # Delete
        response = requests.delete(f"{BASE_URL}/api/portfolio/experience/{exp_id}")
        assert response.status_code == 200
        
        # Verify deletion
        get_response = requests.get(f"{BASE_URL}/api/portfolio/experience")
        experiences = get_response.json()
        exp_ids = [e['id'] for e in experiences]
        assert exp_id not in exp_ids


class TestProjectsCRUD:
    """Projects CRUD operations tests"""
    
    def test_get_projects(self):
        """Test GET /api/portfolio/projects"""
        response = requests.get(f"{BASE_URL}/api/portfolio/projects")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if len(data) > 0:
            assert 'name' in data[0]
            assert 'description' in data[0]
    
    def test_create_project(self):
        """Test POST /api/portfolio/projects"""
        new_project = {
            "name": "TEST_Project",
            "description": "Test project description",
            "technologies": ["React", "Python"],
            "link": "https://test.com"
        }
        response = requests.post(f"{BASE_URL}/api/portfolio/projects", json=new_project)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert data['data']['name'] == "TEST_Project"
        
        project_id = data['data']['id']
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/projects/{project_id}")
    
    def test_update_project(self):
        """Test PUT /api/portfolio/projects/{id}"""
        # Create project
        new_project = {
            "name": "TEST_Update Project",
            "description": "Original"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/projects", json=new_project)
        project_id = create_response.json()['data']['id']
        
        # Update
        update_data = {
            "name": "TEST_Update Project",
            "description": "Updated description"
        }
        response = requests.put(f"{BASE_URL}/api/portfolio/projects/{project_id}", json=update_data)
        assert response.status_code == 200
        assert response.json()['data']['description'] == "Updated description"
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/projects/{project_id}")
    
    def test_delete_project(self):
        """Test DELETE /api/portfolio/projects/{id}"""
        # Create project
        new_project = {
            "name": "TEST_Delete Project",
            "description": "To be deleted"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/projects", json=new_project)
        project_id = create_response.json()['data']['id']
        
        # Delete
        response = requests.delete(f"{BASE_URL}/api/portfolio/projects/{project_id}")
        assert response.status_code == 200


class TestServicesCRUD:
    """Services CRUD operations tests"""
    
    def test_get_services(self):
        """Test GET /api/portfolio/services"""
        response = requests.get(f"{BASE_URL}/api/portfolio/services")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if len(data) > 0:
            assert 'title' in data[0]
            assert 'description' in data[0]
    
    def test_create_service(self):
        """Test POST /api/portfolio/services"""
        new_service = {
            "title": "TEST_Service",
            "icon": "Code",
            "description": "Test service description"
        }
        response = requests.post(f"{BASE_URL}/api/portfolio/services", json=new_service)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert data['data']['title'] == "TEST_Service"
        
        service_id = data['data']['id']
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/services/{service_id}")
    
    def test_update_service(self):
        """Test PUT /api/portfolio/services/{id}"""
        # Create service
        new_service = {
            "title": "TEST_Update Service",
            "description": "Original"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/services", json=new_service)
        service_id = create_response.json()['data']['id']
        
        # Update
        update_data = {
            "title": "TEST_Update Service",
            "description": "Updated description"
        }
        response = requests.put(f"{BASE_URL}/api/portfolio/services/{service_id}", json=update_data)
        assert response.status_code == 200
        assert response.json()['data']['description'] == "Updated description"
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/services/{service_id}")
    
    def test_delete_service(self):
        """Test DELETE /api/portfolio/services/{id}"""
        # Create service
        new_service = {
            "title": "TEST_Delete Service",
            "description": "To be deleted"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/services", json=new_service)
        service_id = create_response.json()['data']['id']
        
        # Delete
        response = requests.delete(f"{BASE_URL}/api/portfolio/services/{service_id}")
        assert response.status_code == 200


class TestEducationCRUD:
    """Education CRUD operations tests"""
    
    def test_get_education(self):
        """Test GET /api/portfolio/education"""
        response = requests.get(f"{BASE_URL}/api/portfolio/education")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if len(data) > 0:
            assert 'degree' in data[0]
            assert 'institution' in data[0]
    
    def test_create_education(self):
        """Test POST /api/portfolio/education"""
        new_edu = {
            "degree": "TEST_Masters",
            "institution": "TEST_University",
            "period": "2024 - 2026"
        }
        response = requests.post(f"{BASE_URL}/api/portfolio/education", json=new_edu)
        assert response.status_code == 200
        data = response.json()
        assert data.get('success') == True
        assert data['data']['degree'] == "TEST_Masters"
        
        edu_id = data['data']['id']
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/education/{edu_id}")
    
    def test_update_education(self):
        """Test PUT /api/portfolio/education/{id}"""
        # Create education
        new_edu = {
            "degree": "TEST_Update Degree",
            "institution": "TEST_Institution",
            "period": "2024"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/education", json=new_edu)
        edu_id = create_response.json()['data']['id']
        
        # Update
        update_data = {
            "degree": "TEST_Update Degree",
            "institution": "TEST_Updated Institution",
            "period": "2024"
        }
        response = requests.put(f"{BASE_URL}/api/portfolio/education/{edu_id}", json=update_data)
        assert response.status_code == 200
        assert response.json()['data']['institution'] == "TEST_Updated Institution"
        
        # Cleanup
        requests.delete(f"{BASE_URL}/api/portfolio/education/{edu_id}")
    
    def test_delete_education(self):
        """Test DELETE /api/portfolio/education/{id}"""
        # Create education
        new_edu = {
            "degree": "TEST_Delete Degree",
            "institution": "TEST_Institution",
            "period": "2024"
        }
        create_response = requests.post(f"{BASE_URL}/api/portfolio/education", json=new_edu)
        edu_id = create_response.json()['data']['id']
        
        # Delete
        response = requests.delete(f"{BASE_URL}/api/portfolio/education/{edu_id}")
        assert response.status_code == 200


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
