import { UserRound } from "lucide-react";
import { InputField } from "@/shared/components/ui/fields/input-field";
import { SectionTitle } from "@/shared/components/ui/section-title";

/** Nome e cargo ocupam a linha toda; contatos em pares quando o painel tem espaço. */
export const BasicInfoSection = () => {
  return (
    <section className="flex flex-col gap-5">
      <SectionTitle
        icon={UserRound}
        title="Informações básicas"
        description="Como você aparece no topo do currículo."
      />

      <div className="grid grid-cols-1 gap-x-3 gap-y-4 @md:grid-cols-2">
        <InputField
          containerClassName="@md:col-span-2"
          name="content.infos.fullName"
          label="Nome completo"
          placeholder="Seu nome"
          autoComplete="name"
        />
        <InputField
          containerClassName="@md:col-span-2"
          name="content.infos.headline"
          label="Título profissional"
          placeholder="Desenvolvedor Full Stack"
          autoComplete="organization-title"
        />
        <InputField
          name="content.infos.email"
          label="E-mail"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
        />
        <InputField
          name="content.infos.phone"
          label="Telefone"
          type="tel"
          placeholder="(11) 99999-9999"
          autoComplete="tel"
        />
        <InputField
          name="content.infos.website"
          label="Site ou LinkedIn"
          type="url"
          placeholder="linkedin.com/in/voce"
          autoComplete="url"
        />
        <InputField
          name="content.infos.location"
          label="Localização"
          placeholder="São Paulo, SP"
          autoComplete="address-level2"
        />
      </div>
    </section>
  );
};
