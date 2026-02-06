export type ServiceType = "authentication";

export class ServiceConfig {
  private readonly serviceUrls: Record<ServiceType, string>;

  constructor() {
    this.serviceUrls = {
      authentication: this.getRequiredEnvVar("AUTHENTICATION_SERVICE_HOST"),
    };
  }

  public GetServiceUrl(serviceType?: ServiceType) {
    if (!serviceType) {
      throw new Error("An invalid service type was provided.");
    }
    return this.serviceUrls[serviceType];
  }

  private getRequiredEnvVar(name: string) {
    const value = process.env[name];

    if (value === undefined) {
      throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
  }
}
