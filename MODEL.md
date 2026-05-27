# Data Model Design

## Overview

The platform is designed around enterprise ESG reporting workflows where sustainability data is collected, normalized, reviewed, and audited.

The system separates:
- companies
- ingestion sources
- emission records
- review decisions
- audit logs

This improves scalability and audit traceability.

---

# Core Models

---

## 1. Company

Represents an organization submitting ESG data.

### Fields
- name
- industry
- created_at

### Purpose
Supports multi-company ESG reporting architecture.

---

## 2. DataSource

Represents external systems providing ESG data.

### Example Sources
- SAP
- ERP exports
- CSV uploads
- procurement systems

### Fields
- company
- source_type
- uploaded_at

### Purpose
Tracks where sustainability data originated from.

---

## 3. EmissionRecord

Core model containing normalized emission activity data.

### Fields
- company
- source
- category
- activity_type
- quantity
- unit
- normalized_quantity
- normalized_unit
- emissions_kg_co2e
- is_suspicious

### Purpose
Stores operational ESG activity data.

### Special Logic
High quantities are automatically flagged for analyst review.

---

## 4. ReviewDecision

Represents analyst review actions.

### Fields
- emission_record
- reviewer
- decision
- comments
- reviewed_at

### Purpose
Supports audit review workflow and compliance validation.

---

## 5. AuditLog

Tracks important system actions.

### Fields
- action
- timestamp
- user

### Purpose
Provides audit-ready system traceability.

---

# Design Principles

## Separation of Concerns

Each model handles a specific business responsibility:
- ingestion
- emissions
- reviews
- auditing

This improves maintainability and scalability.

---

## Auditability

The platform prioritizes:
- traceable ingestion
- review visibility
- suspicious record detection
- audit workflow readiness

---

## Extensibility

The architecture allows future support for:
- AI anomaly detection
- multi-source integrations
- authentication systems
- cloud deployment
- ESG scoring engines

---

# Assumptions

Current prototype assumes:
- standardized CSV structure
- simplified emissions calculation
- single analyst workflow
- local deployment environment

These assumptions were chosen to prioritize rapid prototype development.