import { supabase } from "@/lib/supabase";

export async function signUp(
  email: string,
  password: string,
  fullName: string,
  studentId: string
) {
  const result = await supabase.auth.signUp({
    email,
    password,
  });

  if (result.error) {
    return result;
  }

  if (result.data.user) {
    const { error: profileError } =
      await supabase.from("profiles").insert([
        {
          id: result.data.user.id,
          full_name: fullName,
          student_id: studentId,
          email: email,
        },
      ]);

    if (profileError) {
      console.error(
        "PROFILE ERROR:",
        profileError
      );

      return {
        data: result.data,
        error: profileError,
      };
    }
  }

  return result;
}

export async function signIn(
  email: string,
  password: string
) {
  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}