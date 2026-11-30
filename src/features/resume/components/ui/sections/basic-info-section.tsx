import { UserRound } from "lucide-react";
import { InputField } from "@/shared/components/ui/fields/input-field";
import { SwitchField } from "@/shared/components/ui/fields/switch-field";
import { SectionTitle } from "@/shared/components/ui/section-title";

export const BasicInfoSection = () => {
  return (
    <section className="flex flex-col gap-4">
      <SectionTitle icon={UserRound} title="Informações básicas" />

      <div className="flex items-end gap-3">
        <InputField
          containerClassName="flex-1"
          name="content.image.url"
          label="Imagem"
          placeholder="https://exemplo.com/foto.jpg"
          type="url"
        />
        <SwitchField
          containerClassName="h-9 justify-center"
          name="content.image.visible"
          label="Exibir"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          name="content.infos.fullName"
          label="Nome completo"
          placeholder="Seu nome"
        />
        <InputField
          name="content.infos.headline"
          label="Título profissional"
          placeholder="Desenvolvedor Full Stack"
        />
        <InputField
          name="content.infos.email"
          label="E-mail"
          type="email"
          placeholder="voce@exemplo.com"
        />
        <InputField
          name="content.infos.website"
          label="Website"
          type="url"
          placeholder="https://seusite.com"
        />
        <InputField
          name="content.infos.phone"
          label="Telefone"
          type="tel"
          placeholder="(11) 99999-9999"
        />
        <InputField
          name="content.infos.location"
          label="Localização"
          placeholder="São Paulo, SP"
        />
      </div>
    </section>
  );
};
