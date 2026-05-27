# Architectural Decisions & Tradeoffs

## 1. Django REST Framework for Backend

### Decision
Used Django REST Framework to build APIs for ESG data management.

### Reason
DRF provides:
- fast API development
- serializer support
- admin panel integration
- scalable architecture

### Tradeoff
SQLite was used instead of PostgreSQL for faster local setup and simpler evaluation.

---

## 2. React Frontend

### Decision
Used React with Vite for frontend dashboard development.

### Reason
React supports:
- reusable components
- dynamic dashboard rendering
- scalable UI workflows

Vite improves:
- development speed
- frontend performance

### Tradeoff
Minimal styling approach was chosen instead of a full design system to prioritize core functionality.

---

## 3. Suspicious Record Detection

### Decision
Implemented rule-based anomaly detection.

### Logic
Records with unusually high quantities are flagged as suspicious.

Example:
- fuel quantity > 10000 liters

### Reason
Simple deterministic rules are easier to audit and explain during compliance reviews.

### Tradeoff
Rule-based detection is less flexible than AI/ML anomaly detection but faster to implement and easier to validate.

---

## 4. CSV-Based Data Ingestion

### Decision
Implemented CSV upload support to simulate enterprise ERP exports.

### Reason
Many enterprise systems export operational data through CSV files.

### Tradeoff
The ingestion pipeline currently assumes standardized column names.

Future versions could support:
- dynamic column mapping
- schema validation
- multiple ERP formats

---

## 5. Review Workflow Design

### Decision
Added analyst approval and rejection workflow UI.

### Reason
ESG reporting often requires:
- manual review
- audit validation
- suspicious transaction approval

### Tradeoff
Current workflow is frontend-only and does not persist review actions in database yet.

---

## 6. Visualization & Dashboard Metrics

### Decision
Added:
- metrics cards
- emission charts
- suspicious alerts
- searchable records

### Reason
These features improve:
- analyst visibility
- operational monitoring
- audit readiness

### Tradeoff
Dashboard focuses on prototype-level insights rather than advanced analytics.

---

## 7. Future Improvements

Potential enhancements:
- authentication system
- role-based access
- AI anomaly detection
- cloud deployment
- real-time ingestion
- ESG scoring engine
- external ERP integrations