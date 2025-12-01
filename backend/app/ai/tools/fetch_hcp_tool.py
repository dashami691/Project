# backend/app/ai/tools/fetch_hcp_tool.py
def fetch_hcp_tool(hcp_id: str):
    """
    Fetch HCP details from a directory — here we provide a stubbed example.
    In production, this would query a proper HCP master data table or external service.
    """
    # example stub
    example = {
        "hcp_id": hcp_id,
        "name": "Dr. Example",
        "speciality": "Cardiology",
        "location": "Mumbai",
        "email": "dr.example@hospital.org"
    }
    return example
