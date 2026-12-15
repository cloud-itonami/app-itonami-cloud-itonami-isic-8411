import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8411 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCaseIntake = defineObject({
  apiName: "CaseIntake",
  displayName: "Case Intake Record",
  pluralDisplayName: "Case Intake Records",
  description: "A citizen-submitted case or service request entering the public administration pipeline, tracked from initial filing through resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseNumber: str(),
    submitterId: str(),
    serviceCategory: str(),
    jurisdictionCode: str(),
    filingTimestamp: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureAssessment = defineObject({
  apiName: "ProcedureAssessment",
  displayName: "Administrative Procedure Assessment",
  pluralDisplayName: "Administrative Procedure Assessments",
  description: "A regulatory assessment of applicable administrative procedures and appeal rights for a given jurisdiction and service category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentCode: str(),
    jurisdictionCode: str(),
    serviceCategory: str(),
    statutoryDeadlineDays: int(),
    usesBusinessDays: bool(),
    appealWindowDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseDecision = defineObject({
  apiName: "CaseDecision",
  displayName: "Case Decision Record",
  pluralDisplayName: "Case Decision Records",
  description: "The formal administrative decision rendered on a case, including outcome, reasoning, and notification requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    caseIntakeId: str(),
    outcome: str(),
    decisionTimestamp: ts(),
    reasoningSummary: str(),
    governorCheckPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitizenNotification = defineObject({
  apiName: "CitizenNotification",
  displayName: "Citizen Notification Record",
  pluralDisplayName: "Citizen Notification Records",
  description: "A formal notification sent to a citizen regarding a case decision, tracking delivery and acknowledgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    notificationCode: str(),
    caseIntakeId: str(),
    decisionId: str(),
    channel: str(),
    sentTimestamp: ts(),
    delivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppealRecord = defineObject({
  apiName: "AppealRecord",
  displayName: "Appeal Record",
  pluralDisplayName: "Appeal Records",
  description: "An appeal filed by a citizen contesting a case decision, tracked through the administrative review process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appealNumber: str(),
    caseIntakeId: str(),
    decisionId: str(),
    filedTimestamp: ts(),
    withinDeadline: bool(),
    grounds: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionRegistry = defineObject({
  apiName: "JurisdictionRegistry",
  displayName: "Jurisdiction Registry Entry",
  pluralDisplayName: "Jurisdiction Registry Entrys",
  description: "A registered jurisdiction with its administrative boundaries, governance structure, and applicable procedure rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    populationEstimate: int(),
    governanceLevel: str(),
    activeProcedureCount: int(),
    lastSynced: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseIntakeHasDecision = defineLink({
  apiName: "caseIntakeHasDecision",
  one: {
    object: objCaseIntake,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseDecision,
    metadata: {
      apiName: "originatingCase",
      displayName: "originatingCase",
      pluralDisplayName: "originatingCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseDecisionHasNotification = defineLink({
  apiName: "caseDecisionHasNotification",
  one: {
    object: objCaseDecision,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitizenNotification,
    metadata: {
      apiName: "relatedDecision",
      displayName: "relatedDecision",
      pluralDisplayName: "relatedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseDecisionHasAppeal = defineLink({
  apiName: "caseDecisionHasAppeal",
  one: {
    object: objCaseDecision,
    metadata: {
      apiName: "appeals",
      displayName: "appeals",
      pluralDisplayName: "appeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppealRecord,
    metadata: {
      apiName: "appealedDecision",
      displayName: "appealedDecision",
      pluralDisplayName: "appealedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionGovernsProcedure = defineLink({
  apiName: "jurisdictionGovernsProcedure",
  one: {
    object: objJurisdictionRegistry,
    metadata: {
      apiName: "procedureAssessments",
      displayName: "procedureAssessments",
      pluralDisplayName: "procedureAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureAssessment,
    metadata: {
      apiName: "governingJurisdiction",
      displayName: "governingJurisdiction",
      pluralDisplayName: "governingJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionReceivesCase = defineLink({
  apiName: "jurisdictionReceivesCase",
  one: {
    object: objJurisdictionRegistry,
    metadata: {
      apiName: "caseIntakes",
      displayName: "caseIntakes",
      pluralDisplayName: "caseIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseIntake,
    metadata: {
      apiName: "receivingJurisdiction",
      displayName: "receivingJurisdiction",
      pluralDisplayName: "receivingJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCaseIntake = defineCreateObjectAction({
  objectType: objCaseIntake,
  apiName: "register-case-intake",
  displayName: "Register Case Intake",
  description: "Creates a new case intake record from a citizen-submitted service request, assigning a case number and setting initial workflow status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    submitterId: reqStr(),
    serviceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderCaseDecision = defineCreateObjectAction({
  objectType: objCaseDecision,
  apiName: "render-case-decision",
  displayName: "Render Case Decision",
  description: "Produces a formal administrative decision on a case, validating against the public administration governor and recording the outcome and reasoning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    caseIntakeId: reqStr(),
    outcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCitizenNotification = defineCreateObjectAction({
  objectType: objCitizenNotification,
  apiName: "dispatch-citizen-notification",
  displayName: "Dispatch Citizen Notification",
  description: "Sends a formal notification to the citizen regarding a case decision, selecting the appropriate channel and language.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    notificationCode: reqStr(),
    caseIntakeId: reqStr(),
    decisionId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileAppeal = defineCreateObjectAction({
  objectType: objAppealRecord,
  apiName: "file-appeal",
  displayName: "File Appeal",
  description: "Records a citizen appeal against a case decision, validating that the appeal falls within the statutory appeal window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appealNumber: reqStr(),
    caseIntakeId: reqStr(),
    decisionId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionRegistry = defineCreateObjectAction({
  objectType: objJurisdictionRegistry,
  apiName: "update-jurisdiction-registry",
  displayName: "Update Jurisdiction Registry",
  description: "Creates or updates a jurisdiction entry in the registry, syncing administrative boundaries and governance metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    populationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessProcedureRequirements = defineCreateObjectAction({
  objectType: objProcedureAssessment,
  apiName: "assess-procedure-requirements",
  displayName: "Assess Procedure Requirements",
  description: "Evaluates and records the applicable administrative procedures, deadlines, and appeal rights for a jurisdiction and service category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentCode: reqStr(),
    jurisdictionCode: reqStr(),
    serviceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
