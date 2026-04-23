import { Page } from "@playwright/test";
import formData from "../test-data/campusFormData.json";

export class CampusFormPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillForm() {
    await this.page.waitForSelector('input[name="FirstName"]');

    await this.page.locator('input[name="FirstName"]').fill(formData.firstName);
    await this.page.locator('input[name="LastName"]').fill(formData.lastName);
    await this.page.locator('input[name="Phone"]').fill(formData.phone);
    await this.page.locator('input[name="Email"]').fill(formData.email);
    await this.page.locator('input[name="Company"]').fill(formData.company);

    await this.page.selectOption("#Institution_Type__c", formData.institutionType);
    await this.page.selectOption("#Title", formData.title);
    await this.page.selectOption("#Department", formData.department);
    await this.page.selectOption("#Self_Reported_Needs__c", formData.selfReportedNeeds);
    await this.page.selectOption("#Country", formData.country);

    // await this.extractDropdownValues();

    await this.page.screenshot({ path: "screenshots/form-filled.png" });

    await this.page.locator("button:has-text('Submit')").click();
    await this.page.waitForTimeout(2000);

    await this.page.screenshot({ path: "screenshots/form-submitted.png" });

    // await this.checkForErrors();
  }


  private getFieldNameFromId(id: string | null): string {
    const fieldMap: Record<string, string> = {
      ValidMsgEmail: "Email",
      ValidMsgPhone: "Phone",
      ValidMsgFirstName: "First Name",
      ValidMsgLastName: "Last Name",
      ValidMsgCompany: "Company"
    };

    return id && fieldMap[id] ? fieldMap[id] : id ?? "Unknown Field";
  }
}